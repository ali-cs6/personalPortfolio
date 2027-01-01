import { checkStack } from './stack.mjs'
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { AxeBuilder } from '@axe-core/playwright'
import { preview } from 'vite'

async function checkAssets(browser, url) {
  const page = await browser.newPage()
  try {
    await page.goto(url)
    const assets = await page.evaluate(async () => {
      const urls = new Set([
        ...Array.from(document.images, img => img.src),
        ...Array.from(document.querySelectorAll('.credential'), link => link.href),
        document.querySelector('link[rel=icon]').href,
      ])
      await Promise.all([...urls].map(async src => {
        const image = new Image()
        image.src = src
        await image.decode()
      }))
      const fonts = await document.fonts.load('700 20px Space')
      return { urls: [...urls], fonts: fonts.length }
    })
    assert.equal(assets.urls.length, 18)
    assert.ok(assets.urls.every(src => src.startsWith(url)))
    assert.ok(assets.fonts > 0)
    assert.equal(await page.locator('form button').isEnabled(), true)
    assert.equal(await page.locator('.art').count(), 3)
    console.log('18 images decoded and local font loaded at', url)
  } finally {
    await page.close()
  }
}

const options = { preview: { host: '127.0.0.1', port: 4180 }, logLevel: 'error' }
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const server = await preview({ ...options, base: '/personalPortfolio/' })
const url = server.resolvedUrls.local[0]
try {
  const root = await preview({ ...options, base: '/' })
  try {
    await checkAssets(browser, root.resolvedUrls.local[0])
  } finally {
    root.httpServer.close()
  }
  assert.equal(new URL(url).pathname, '/personalPortfolio/')
  await checkAssets(browser, url)
  await checkStack(browser, url)
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await context.newPage()
  page.setDefaultTimeout(6000)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('response', response => {
    if (response.url().startsWith(url) && response.status() >= 400) errors.push(response.url())
  })
  await page.addInitScript(() => {
    window.shifts = 0
    new PerformanceObserver(list => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) window.shifts += entry.value
      }
    }).observe({ type: 'layout-shift', buffered: true })
  })
  await page.goto(url)
  await page.evaluate(() => document.fonts.ready)
  await page.waitForFunction(() => performance.getEntriesByName('first-contentful-paint').length > 0)
  const metrics = await page.evaluate(() => ({
    paintMs: performance.getEntriesByName('first-contentful-paint')[0].startTime,
    layoutShift: window.shifts,
    assets: performance.getEntriesByType('resource').map(entry => entry.name),
  }))
  console.log('Local initial render', metrics)
  assert.ok(metrics.assets.every(asset => asset.startsWith(url)))
  assert.equal(metrics.assets.filter(asset => asset.endsWith('.js')).length, 1)
  assert.ok(metrics.layoutShift < 0.1)
  assert.ok(!metrics.assets.some(asset => asset.includes('/certificates/')))
  for (const width of [320, 375, 390, 510, 600, 760, 768, 960, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'overflow ' + width)
    if (process.env.CAPTURE && [390, 1280, 768].includes(width)) {
      await page.screenshot({ path: '/tmp/portfolio-' + width + '.png', fullPage: true })
    }
  }
  console.log('11 viewport sizes passed')
  const cv = await page.pdf({
    path: process.env.CAPTURE ? '/tmp/portfolio-print.pdf' : undefined,
    preferCSSPageSize: true,
  })
  assert.equal(cv.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length, 1, 'CV page count')
  await page.keyboard.press('Tab')
  assert.equal(await page.evaluate(() => document.activeElement.className), 'skip')
  for (const id of ['projects', 'about', 'achievements', 'skills', 'contact']) {
    await page.locator('header [href="#' + id + '"]').click()
    await page.waitForURL(u => u.hash === '#' + id)
  }
  await page.locator('.recognition-link').click()
  await page.waitForURL(u => u.hash === '#achievements')
  const gallery = page.locator('.credentials')
  const viewer = page.locator('#viewer')
  const feature = page.locator('.awards a').first()
  assert.ok(!await gallery.locator('ul').isVisible())
  await feature.locator('img').evaluate(img => img.decode())
  if (process.env.CAPTURE) await page.locator('#achievements').screenshot({ path: '/tmp/awards.png' })
  await feature.click()
  await viewer.locator('img').evaluate(img => img.decode())
  assert.equal(await viewer.locator('p').textContent(), 'Unsigned preview')
  await page.keyboard.press('ArrowLeft')
  assert.equal(await viewer.locator('.meta').textContent(), '8 / 8')
  await viewer.getByLabel('Next certificate').click()
  assert.equal(await viewer.locator('.meta').textContent(), '1 / 8')
  await page.keyboard.press('Escape')
  assert.ok(await feature.evaluate(el => document.activeElement === el))
  await gallery.locator('summary').click()
  assert.ok(await gallery.locator('ul').isVisible())
  for (const link of await gallery.locator('a').all()) {
    await link.scrollIntoViewIfNeeded()
    await link.locator('img').evaluate(img => img.decode())
    await link.click()
    await viewer.locator('img').evaluate(img => img.decode())
    assert.equal(await viewer.locator('img').getAttribute('src'), await link.evaluate(el => el.href))
    await viewer.getByLabel('Close certificate').click()
  }
  if (process.env.CAPTURE) await gallery.screenshot({ path: '/tmp/credentials.png' })
  await gallery.locator('summary').click()
  assert.ok(!await gallery.locator('ul').isVisible())
  for (const summary of await page.locator('summary').all()) {
    await summary.focus()
    await page.keyboard.press('Enter')
    assert.ok(await summary.evaluate(el => el.parentElement.open))
  }
  for (const width of [1280, 320]) {
    console.log("Scanning accessibility at", width)
    await page.setViewportSize({ width, height: 880 })
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    const result = await new AxeBuilder({ page }).analyze()
    assert.deepEqual(result.violations.map(v => [v.id, v.nodes.map(n => n.target)]), [])
  }
  console.log('Navigation, keyboard disclosures and axe checks passed')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await gallery.locator('summary').click()
  await gallery.locator('ul').waitFor({ state: 'hidden' })
  await gallery.locator('summary').click()
  await gallery.locator('li').first().waitFor({ state: 'visible' })
  await gallery.locator('a').first().click()
  await viewer.locator('img').evaluate(img => img.decode())
  assert.ok(await viewer.evaluate(el => el.scrollWidth <= el.clientWidth))
  await page.keyboard.press('Escape')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  let calls = 0
  await page.route('https://api.emailjs.com/**', route => {
    calls++
    return route.fulfill({ status: calls === 1 ? 500 : 200, body: 'mock', headers: { 'access-control-allow-origin': '*' } })
  })
  const submit = page.locator('form button')
  const message = page.locator('textarea')
  await submit.click()
  assert.ok(await page.evaluate(() => !document.querySelector('form').checkValidity()))
  await page.fill('[name=from_name]', 'Test')
  await page.fill('[name=from_email]', 'test@example.org')
  await message.fill('   ')
  await submit.click()
  await page.getByText('Please complete all fields.').waitFor()
  assert.equal(calls, 0)
  await message.fill('Test message')
  await submit.click()
  await page.getByText(/Could not send/).waitFor()
  assert.equal(await message.inputValue(), 'Test message')
  await submit.click()
  await page.getByText(/Your message was sent/).waitFor()
  assert.equal(await message.inputValue(), '')
  assert.equal(calls, 2)
  assert.deepEqual(errors, [])
  const staticPage = await browser.newPage({ javaScriptEnabled: false })
  await staticPage.goto(url)
  await staticPage.locator('.credentials summary').click()
  const staticLink = staticPage.locator('.credentials a').first()
  await staticLink.waitFor({ state: 'visible' })
  assert.equal(await staticPage.locator('.project').count(), 3)
  assert.ok(await staticPage.locator('a[href^="mailto:"]').isVisible())
  await staticLink.click()
  await staticPage.waitForURL('**/certificates/metrix-2026.webp')
  console.log('Form validation, simulated failure, retry and no-JS fallback passed')
} finally {
  await browser.close()
  server.httpServer.close()
}
