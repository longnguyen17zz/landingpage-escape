import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')

test('the production HTML renders the six principle cards in order and preserves the method links', () => {
  const ids = ['essence', 'connect-vocabulary', 'system', 'articulate', 'push', 'expand']
  assert.deepEqual([...html.matchAll(/<div id="([^"]+)" class="quy-method-intro"/g)].map((match) => match[1]), ids)
  for (const id of ids) assert.ok(html.includes('href="#' + id + '"'))
  assert.match(html, /<html lang="vi">/)
  assert.match(html, /<h1[ >]/)
  assert.match(html, /id="consultation"/)
})

test('publication includes the approved first student profile and retains the form gate', () => {
  assert.match(html, /id="stories"[\s\S]*id="essence"[\s\S]*id="student-results"/)
  assert.equal([...html.matchAll(/<li><figure class="student-result"/g)].length, 5)
  const storyPanel = html.slice(html.indexOf('id="student-story-panel"'), html.indexOf('id="student-results"'))
  assert.ok(storyPanel.includes('Hành trình của Bùi Gia Tiến'))
  assert.ok(storyPanel.includes('/student-stories/gia-tien-essence-frame-1.webp'))
  assert.match(html, /Nguyễn Trọng Quý/)
  assert.match(html, /Trường THCS Nguyễn Du/)
  assert.match(html, /\/student-stories\/testimonial-1\.webp/)
  for (const path of ['m1', 'm2']) {
    assert.ok(html.includes('href="https://trainghiem.ppsvietnam.edu.vn/' + path + '"'))
  }
  const consultation = html.slice(html.indexOf('id="consultation"'), html.indexOf('</form>'))
  assert.match(consultation, /<button[^>]*type="submit"[^>]*disabled/)
})

test('prerendered portraits reference published image files', async () => {
  const images = [...new Set([...html.matchAll(/(?:src|href)="([^"]+\.(?:webp|png))"/g)].map((match) => match[1]).filter((url) => !url.startsWith('/student-stories/')))]
  assert.ok(images.some((image) => image.startsWith('/assets/teacher-phuc-navy-cutout-')))
  for (const image of images) {
    assert.match(image, /^\/assets\//)
    const bytes = await readFile(new URL('../dist' + image, import.meta.url))
    if (image.endsWith('.png')) assert.equal(bytes.toString('hex', 0, 8), '89504e470d0a1a0a')
    else assert.equal(bytes.toString('ascii', 8, 12), 'WEBP')
  }
})

test('all five approved student portraits are served from the production output', async () => {
  for (const portrait of ['testimonial-1', 'testimonial-2', 'testimonial-3', 'bui-gia-tien', 'pham-vu-hai']) {
    const bytes = await readFile(new URL('../dist/student-stories/' + portrait + '.webp', import.meta.url))
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP')
  }
})
