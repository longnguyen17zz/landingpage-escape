import { createRequire } from 'node:module'
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { mkdir } from 'node:fs/promises'

const require = createRequire(import.meta.url)
const { chromium } = require(process.env.ESCAPE_PLAYWRIGHT || 'playwright')
const browser = await chromium.launch({ executablePath: process.env.ESCAPE_BROWSER || undefined, headless: true })
const base = process.env.ESCAPE_PREVIEW || 'http://127.0.0.1:4173'
const screenshotDir = new URL('../docs/screenshots/', import.meta.url)
await mkdir(screenshotDir, { recursive: true })

try {
  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce', hasTouch: width < 761 })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
    assert.equal((await page.goto(base)).status(), 200)
    assert.equal(await page.locator('[data-method]').count(), 7)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'overflow at ' + width)
    if ([390, 1440].includes(width)) {
      await page.screenshot({ path: fileURLToPath(new URL('escape-' + width + '.png', screenshotDir)), fullPage: true })
      await page.screenshot({ path: fileURLToPath(new URL('hero-' + width + '.png', screenshotDir)) })
    }
    if (width === 390) {
      await page.getByText('Menu', { exact: true }).tap()
      await page.getByRole('navigation', { name: 'Điều hướng di động' }).getByText('FAQ').tap()
      assert.equal(new URL(page.url()).hash, '#faq')
    }
    if (width === 1440) {
      const click = (id, name) => page.locator('#' + id).getByRole('button', { name, exact: true }).click()
      await page.locator('#essence [aria-pressed="false"]').first().focus()
      await page.keyboard.press('Enter')
      await click('system', 'LOVE')
      await click('system', 'Hiện chuỗi phụ âm')
      await click('connect-vocabulary', 'Kết nối 5 từ')
      await click('connect-listening', 'Hiện cụm từ dự đoán')
      await click('articulate', 'Thêm lượt xác nhận minh họa')
      for (let attempt = 0; attempt < 3; attempt++) await click('push', 'Làm lại')
      await click('push', 'Xin hỗ trợ')
      await click('push', 'Làm lại')
      assert.match(await page.locator('#push [aria-live]').allTextContents().then(parts => parts.join(' ')), /55%/)
      await click('expand', 'Hướng dọc · Hỏi cùng lớp')
      await click('expand', 'Hướng ngang · Chọn Place và mở lớp mới')
      for (const reset of await page.getByRole('button', { name: 'Đặt lại', exact: true }).all()) await reset.click()
      assert.equal(await page.locator('#faq details[open]').count(), 1)
      await page.locator('#faq summary').first().click()
      assert.equal(await page.locator('#faq details[open]').count(), 0)
      await page.locator('#expand .button').click()
      assert.equal(new URL(page.url()).searchParams.get('source'), 'expand')
      await page.goBack()
      assert.equal(new URL(page.url()).searchParams.get('source'), null)
      assert.equal(await page.getByRole('button', { name: 'Gửi đăng ký tư vấn' }).isDisabled(), true)
    }
    if (process.env.ESCAPE_AXE && [390, 1440].includes(width)) {
      await page.addScriptTag({ path: process.env.ESCAPE_AXE })
      const violations = await page.evaluate(async () => (await window.axe.run()).violations.map(({id, nodes}) => ({id, nodes: nodes.map(node => node.target)})))
      assert.deepEqual(violations, [], 'axe violations at ' + width)
    }
    assert.deepEqual(errors, [], 'browser errors at ' + width)
    await page.close()
    console.log('Chromium OK at ' + width + ' px')
  }

  if (process.env.ESCAPE_MOCK_PREVIEW) {
    const page = await browser.newPage()
    await page.goto(process.env.ESCAPE_MOCK_PREVIEW + '/?utm_source=qa')
    await page.locator('#system .button').click()
    assert.equal(new URL(page.url()).searchParams.get('utm_source'), 'qa')
    const form = page.locator('.consultation-form')
    const submit = form.getByRole('button', { name: 'Gửi đăng ký tư vấn' })
    await submit.click()
    assert.equal(await form.locator('[aria-invalid=true]').getAttribute('name'), 'name')
    await form.getByLabel('Họ và tên').fill('Dữ liệu mẫu')
    await form.getByLabel('Số điện thoại').fill('0900000000')
    await form.getByLabel('Đối tượng').selectOption('Phụ huynh')
    await form.getByRole('checkbox', { name: 'Nghe', exact: true }).check()
    await form.getByRole('checkbox', { name: /Tôi đồng ý/ }).check()
    await submit.click()
    await form.getByText(/Đã chạy thử biểu mẫu/).waitFor()
    assert.equal(await form.getByLabel('Họ và tên').inputValue(), '')
    await page.close()
    console.log('Dev mock validation and successful submission verified')
  }
  const noScript = await browser.newPage({ javaScriptEnabled: false })
  await noScript.goto(base)
  assert.equal(await noScript.locator('[data-method]').count(), 7)
  assert.equal(await noScript.locator('#faq details[open]').count(), 1)
  await noScript.locator('#faq summary').first().click()
  assert.equal(await noScript.locator('#faq details[open]').count(), 0)
  console.log('Core HTML and FAQ available with JavaScript disabled')
} finally {
  await browser.close()
}
