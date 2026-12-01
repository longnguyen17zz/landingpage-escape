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
  assert.match(html, /id="why-escape"[\s\S]*id="stories"[\s\S]*id="essence"/)
  assert.doesNotMatch(html, /Nguyễn Trọng Quý|Nguyễn Anh Nhật Minh|testimonial-[12]\.webp|trainghiem\.ppsvietnam\.edu\.vn/)
  if (!process.env.VITE_LEAD_ENDPOINT) assert.match(html, /Biểu mẫu đăng ký tư vấn hiện chưa mở/)
})

test('prerendered portraits reference published WebP files', async () => {
  const images = [...new Set([...html.matchAll(/(?:src|href)="([^"]+\.webp)"/g)].map((match) => match[1]))]
  assert.equal(images.length, 8)
  assert.ok(images.some((image) => image.startsWith('/assets/teacher-duo-hero-')))
  for (const image of images) {
    assert.match(image, /^\/assets\//)
    const bytes = await readFile(new URL('../dist' + image, import.meta.url))
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP')
  }
})
