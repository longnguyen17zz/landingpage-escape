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

test('publication includes the approved first student profile and retains the form gate', () => {
  assert.match(html, /id="why-escape"[\s\S]*id="stories"[\s\S]*id="essence"/)
  assert.match(html, /Nguyễn Trọng Quý/)
  assert.match(html, /Trường THCS Nguyễn Du/)
  assert.match(html, /\/student-stories\/testimonial-1\.webp/)
  assert.doesNotMatch(html, /trainghiem\.ppsvietnam\.edu\.vn/)
  if (!process.env.VITE_LEAD_ENDPOINT) assert.match(html, /Biểu mẫu đăng ký tư vấn hiện chưa mở/)
})

test('prerendered portraits reference published WebP files', async () => {
  const images = [...new Set([...html.matchAll(/(?:src|href)="([^"]+\.webp)"/g)].map((match) => match[1]).filter((url) => !url.startsWith('/student-stories/')))]
  assert.equal(images.length, 9)
  for (const teacher of ['phuc', 'riley']) {
    assert.ok(images.some((image) => image.startsWith('/assets/teacher-' + teacher + '-')))
  }
  for (const image of images) {
    assert.match(image, /^\/assets\//)
    const bytes = await readFile(new URL('../dist' + image, import.meta.url))
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP')
  }
})

test('all five approved student portraits are served from the production output', async () => {
  for (let number = 1; number <= 5; number++) {
    const bytes = await readFile(new URL('../dist/student-stories/testimonial-' + number + '.webp', import.meta.url))
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP')
  }
})
