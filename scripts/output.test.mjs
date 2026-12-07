import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')

test('the production HTML renders six chapters in order and preserves the method links', () => {
  assert.deepEqual([...html.matchAll(/<article class="chapter-slide" aria-labelledby="([^"]+)-title"/g)].map((match) => match[1]),
    ['essence', 'system', 'connect-vocabulary', 'articulate', 'push', 'expand'])
  assert.deepEqual([...html.matchAll(/class="chapter-anchor" id="([^"]+)-example"/g)].map((match) => match[1]),
    ['essence', 'system', 'connect-vocabulary', 'connect-listening', 'articulate', 'push', 'expand'])
  assert.match(html, /<html lang="vi">/)
  assert.match(html, /<h1[ >]/)
  assert.match(html, /id="consultation"/)
})

test('publication includes the approved first student profile and retains the form gate', () => {
  assert.match(html, /id="stories"[\s\S]*id="escape-chapters"[\s\S]*id="essence"[\s\S]*id="student-results"/)
  assert.equal([...html.matchAll(/<li><figure class="student-result"/g)].length, 5)
  const storyPanel = html.slice(html.indexOf('id="student-story-panel"'), html.indexOf('id="escape-chapters"'))
  assert.ok(storyPanel.includes('Hành trình của Phạm Ngọc Anh'))
  assert.ok(storyPanel.includes('/student-stories/ngoc-anh-essence-frame-1.webp'))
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
  assert.equal([...html.matchAll(/class="chapter-portrait"/g)].length, 6)
  assert.ok(images.some((image) => image.startsWith('/assets/teacher-phuc-speaking-cutout-')))
  assert.ok(images.some((image) => image.startsWith('/assets/teacher-phuc-navy-cutout-')))
  for (const image of images) {
    assert.match(image, /^\/assets\//)
    const bytes = await readFile(new URL('../dist' + image, import.meta.url))
    if (image.endsWith('.png')) assert.equal(bytes.toString('hex', 0, 8), '89504e470d0a1a0a')
    else assert.equal(bytes.toString('ascii', 8, 12), 'WEBP')
  }
})

test('all five approved student portraits are served from the production output', async () => {
  for (let number = 1; number <= 5; number++) {
    const bytes = await readFile(new URL('../dist/student-stories/testimonial-' + number + '.webp', import.meta.url))
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP')
  }
})
