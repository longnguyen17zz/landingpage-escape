import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')

test('the production HTML includes all seven methods in order without JavaScript', () => {
  assert.deepEqual([...html.matchAll(/data-method="([^"]+)"/g)].map((match) => match[1]),
    ['essence', 'system', 'connect-vocabulary', 'connect-listening', 'articulate', 'push', 'expand'])
  assert.match(html, /<html lang="vi">/)
  assert.match(html, /<h1[ >]/)
  assert.match(html, /id="consultation"/)
})

test('publication does not fabricate evidence or missing experience links', () => {
  assert.doesNotMatch(html, /id="stories"|trainghiem\.ppsvietnam\.edu\.vn/)
  if (!process.env.VITE_LEAD_ENDPOINT) assert.match(html, /Biểu mẫu đăng ký tư vấn hiện chưa mở/)
})
