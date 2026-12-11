// pps_link comes from the server's /r?... campaign links.
const utmKeys = ['pps_link', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const
const sourceKeys = new Set(['hero', 'essence', 'system', 'connect-vocabulary', 'connect-listening', 'articulate', 'push', 'expand', 'consultation'])

export const levels = ['Mất gốc hoặc mới bắt đầu', 'Khoảng 3.0 đến 4.0', 'Khoảng 4.5 đến 5.5', 'Khoảng 6.0 trở lên', 'Chưa biết, cần kiểm tra']
export const goals = ['5.5', '6.0', '6.5', '7.0', '7.5 trở lên', 'Chưa rõ, cần tư vấn']
export const calltimes = ['Nhắn Zalo trước, chưa cần gọi', 'Sáng (8h–12h)', 'Chiều (13h–17h)', 'Tối (18h–21h)']

export interface Lead {
  name: string
  phone: string
  level: string
  goal: string
  calltime: string
  consent: boolean
  source: string
  utm: Record<string, string>
  timestamp: string
}

const mode = import.meta.env.MODE
const endpoint = import.meta.env.VITE_LEAD_ENDPOINT?.trim() as string | undefined
export const isLeadMock = mode === 'development' && import.meta.env.VITE_LEAD_MOCK === 'true' && !endpoint
export const privacyUrl = import.meta.env.VITE_PRIVACY_URL?.trim() as string | undefined
export const isLeadEnabled = isLeadMock || Boolean(endpoint && privacyUrl)

export function readLead(data: FormData, source: string): Lead {
  const query = new URLSearchParams(window.location.search)
  const utm: Record<string, string> = {}
  for (const key of utmKeys) {
    const value = query.get(key)?.trim()
    if (value && /^[a-zA-Z0-9_.~ +\-]{1,100}$/.test(value)) utm[key] = value
  }
  return {
    name: String(data.get('name') ?? '').trim(),
    phone: String(data.get('phone') ?? '').replace(/[\s.()-]/g, ''),
    level: String(data.get('level') ?? ''),
    goal: String(data.get('goal') ?? '').trim(),
    calltime: String(data.get('calltime') ?? ''),
    consent: data.has('consent'),
    source: sourceKeys.has(source) ? source : 'consultation',
    utm,
    timestamp: new Date().toISOString(),
  }
}

const leadFields = ['name', 'phone', 'level', 'goal', 'calltime', 'consent'] as const
export type LeadField = typeof leadFields[number]

export function validateLeadField(lead: Lead, field: LeadField) {
  switch (field) {
    case 'name':
      if (!lead.name) return 'Vui lòng nhập họ tên.'
      if (lead.name.length < 2 || lead.name.length > 80 || !/\p{L}/u.test(lead.name) || /\p{N}/u.test(lead.name)) {
        return 'Họ tên cần từ 2 đến 80 ký tự và không chứa chữ số.'
      }
      break
    case 'phone':
      if (!lead.phone) return 'Vui lòng nhập số điện thoại.'
      // Same rule as the lead server (lead-backend); a looser one ends in a bare HTTP 400.
      if (!/^(?:0|\+84)[35789]\d{8}$/.test(lead.phone)) return 'Nhập số di động Việt Nam 10 chữ số (đầu 03, 05, 07, 08, 09) hoặc dùng mã +84.'
      break
    case 'level':
      if (lead.level && !levels.includes(lead.level)) return 'Chọn một trình độ trong danh sách.'
      break
    case 'goal':
      if (lead.goal && !goals.includes(lead.goal)) return 'Chọn một mục tiêu trong danh sách.'
      break
    case 'calltime':
      if (lead.calltime && !calltimes.includes(lead.calltime)) return 'Chọn một giờ liên hệ trong danh sách.'
      break
    case 'consent':
      if (!lead.consent) return 'Vui lòng tích ô đồng ý trước khi gửi.'
  }
}

export function validateLead(lead: Lead) {
  for (const field of leadFields) {
    const message = validateLeadField(lead, field)
    if (message) return { field, message }
  }
}

export async function submitLead(lead: Lead, requestId: string): Promise<void> {
  const error = validateLead(lead)
  if (error) throw new Error(error.message)
  if (isLeadMock) {
    await new Promise((resolve) => window.setTimeout(resolve, 350))
    if (import.meta.env.VITE_LEAD_MOCK_RESULT === 'error') throw new Error('Lỗi mô phỏng. Bạn có thể thử lại.')
    return
  }
  if (!isLeadEnabled || !endpoint) throw new Error('Biểu mẫu hiện chưa mở đăng ký.')

  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 8000)
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Idempotency-Key': requestId },
      body: JSON.stringify(lead),
      signal: controller.signal,
    })
    if (response.status === 429) throw new Error('Bạn đã gửi nhiều yêu cầu. Vui lòng thử lại sau.')
    if (!response.ok) throw new Error('Chưa thể xác nhận đăng ký. Vui lòng thử lại.')
    const result: unknown = await response.json().catch(() => null)
    if (typeof result !== 'object' || !result || !('accepted' in result) || result.accepted !== true) {
      throw new Error('Chưa thể xác nhận đăng ký. Vui lòng thử lại.')
    }
  } catch (error) {
    if (controller.signal.aborted) throw new Error('Máy chủ phản hồi quá lâu. Bạn có thể gửi lại yêu cầu.')
    if (error instanceof TypeError) throw new Error('Chưa thể kết nối máy chủ. Kiểm tra kết nối và thử lại.')
    throw error
  } finally {
    window.clearTimeout(timeout)
  }
}
