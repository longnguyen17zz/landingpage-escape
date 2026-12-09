import { createSign } from 'node:crypto'

const fields = ['name', 'phone', 'level', 'goal', 'calltime', 'source', 'timestamp']
const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']
const headers = { 'Cache-Control': 'no-store' }
const response = (status, accepted) => Response.json({ accepted }, { status, headers })

function parseLead(input) {
  if (!input || input.consent !== true || fields.some(key => typeof input[key] !== 'string' || input[key].length > 100)) return
  const name = input.name.trim()
  if (name.length < 2 || name.length > 80 || !/\p{L}/u.test(name) || /\p{N}/u.test(name)) return
  if (!/^(?:0|\+84)\d{9}$/.test(input.phone) || !Number.isFinite(Date.parse(input.timestamp))) return
  const lead = Object.fromEntries(fields.map(key => [key, input[key]]))
  lead.name = name
  lead.consent = true
  lead.utm = Object.fromEntries(utmKeys.flatMap(key => {
    const value = input.utm?.[key]
    return typeof value === 'string' && /^[a-zA-Z0-9_.~ +\-]{1,100}$/.test(value) ? [[key, value]] : []
  }))
  return lead
}

async function fetchJson(url, options, timeout = 2500) {
  const result = await fetch(url, { ...options, signal: AbortSignal.timeout(timeout) })
  if (!result.ok) throw new Error('Upstream request failed')
  return result.status === 204 ? undefined : result.json()
}

function database(query, options = {}, timeout) {
  const key = process.env.LEAD_SUPABASE_SERVICE_ROLE_KEY
  return fetchJson(new URL('/rest/v1/escape_leads' + query, process.env.LEAD_SUPABASE_URL), {
    ...options,
    headers: { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', ...options.headers },
  }, timeout)
}

async function sheetToken(timeout) {
  const now = Math.floor(Date.now() / 1000)
  const encode = value => Buffer.from(JSON.stringify(value)).toString('base64url')
  const claim = encode({ alg: 'RS256', typ: 'JWT' }) + '.' + encode({
    iss: process.env.LEAD_GOOGLE_CLIENT_EMAIL,
    scope: 'https://www.googleapis.com/auth/spreadsheets',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now, exp: now + 3600,
  }, timeout)
  const signature = createSign('RSA-SHA256').update(claim).sign(process.env.LEAD_GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'), 'base64url')
  const { access_token } = await fetchJson('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: claim + '.' + signature }),
  })
  return access_token
}

async function syncRow(record, token, timeout) {
  const row = Number(record.id) + 1
  const tab = (process.env.LEAD_GOOGLE_SHEET_TAB || 'ESCAPE Leads').replaceAll("'", "''")
  const range = encodeURIComponent(`'${tab}'!A${row}:J${row}`)
  const sheetId = encodeURIComponent(process.env.LEAD_GOOGLE_SHEET_ID)
  const lead = record.payload
  await fetchJson(`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${range}?valueInputOption=RAW`, {
    method: 'PUT',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify({ values: [[record.request_id, record.created_at, lead.name, lead.phone, lead.level,
      lead.goal, lead.calltime, lead.source, JSON.stringify(lead.utm), lead.consent]] }),
  }, timeout)
  await database('?id=eq.' + record.id, { method: 'PATCH', body: JSON.stringify({ sheet_synced: true }) }, timeout)
}

async function retryPending() {
  const rows = await database('?select=id,request_id,created_at,payload&sheet_synced=is.false&order=id.asc&limit=50')
  if (!rows.length) return response(200, true)
  const token = await sheetToken()
  const outcomes = await Promise.allSettled(rows.map(row => syncRow(row, token)))
  const synced = outcomes.every(outcome => outcome.status === 'fulfilled')
  return response(synced ? 200 : 503, synced)
}

async function recentActivity() {
  const since = encodeURIComponent(new Date(Date.now() - 86400000).toISOString())
  const rows = await database('?select=created_at&created_at=gte.' + since + '&order=created_at.desc&limit=20')
  const minutes = rows.map(row => Math.floor(Date.parse(row.created_at) / 60000)).filter(Number.isFinite)
  return Response.json({ minutes: [...new Set(minutes)] }, {
    headers: { 'Cache-Control': 'public, max-age=60' },
  })
}

async function submit(request) {
  if (request.headers.get('origin') && request.headers.get('origin') !== new URL(request.url).origin) return response(403, false)
  const requestId = request.headers.get('idempotency-key')
  if (!requestId || !/^[a-zA-Z0-9-]{16,100}$/.test(requestId)) return response(400, false)
  if (!request.headers.get('content-type')?.startsWith('application/json')) return response(415, false)
  const raw = await request.text()
  if (raw.length > 4096) return response(413, false)
  const lead = parseLead(JSON.parse(raw || 'null'))
  if (!lead) return response(400, false)

  const [record] = await database('?on_conflict=request_id', {
    method: 'POST',
    headers: { Prefer: 'resolution=ignore-duplicates,return=representation' },
    body: JSON.stringify({ request_id: requestId, payload: lead }),
  })
  if (record) {
    try {
      await syncRow(record, await sheetToken(1000), 1000)
    } catch {
      // The database row remains pending for the next scheduled sync.
    }
  }
  return response(200, true)
}

export default {
  async fetch(request) {
    try {
      if (request.method === 'POST') return await submit(request)
      if (request.method === 'GET') {
        if (new URL(request.url).searchParams.get('view') === 'recent-activity') return await recentActivity()
        const secret = process.env.CRON_SECRET
        if (!secret || request.headers.get('authorization') !== 'Bearer ' + secret) return response(401, false)
        return await retryPending()
      }
      return response(405, false)
    } catch (error) {
      return response(error instanceof SyntaxError ? 400 : 503, false)
    }
  },
}
