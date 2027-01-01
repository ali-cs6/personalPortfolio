import assert from 'node:assert/strict'

export async function checkStack(browser, url) {
  const page = await browser.newPage({ reducedMotion: 'no-preference' })
  page.setDefaultTimeout(6500)
  await page.goto(url)
  await page.evaluate(() => document.fonts.ready)
  const panels = page.locator('main > section')
  assert.deepEqual(await panels.evaluateAll(nodes => nodes.map(n => n.id)),
    ['home', 'projects', 'about', 'achievements', 'skills', 'contact'])

  async function scroll(y) {
    await page.evaluate(top => window.scrollTo({ top, behavior: 'instant' }), y)
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  }

  const filter = panel => panel.evaluate(el => getComputedStyle(el).filter)
  const blur = async panel => Number.parseFloat((await filter(panel)).slice(5))

  for (const [width, height] of [[1440, 900], [1366, 768], [1024, 660]]) {
    await page.setViewportSize({ width, height })
    await scroll(0)
    let y = 0
    const sizes = await panels.evaluateAll(nodes => nodes.map(n => n.getBoundingClientRect().height))
    console.log('Panel heights at', width, height, sizes)
    for (const [i, size] of sizes.entries()) {
      assert.ok(size >= height)
      await scroll(y)
      const panel = panels.nth(i)
      const style = await panel.evaluate(el => {
        const css = getComputedStyle(el)
        return [css.position, css.zIndex, css.backgroundColor]
      })
      assert.equal(style[0], 'sticky')
      assert.equal(Number(style[1]), i + 1)
      assert.match(style[2], /^rgb\(/)
      if (process.env.CAPTURE && width === 1440) {
        await page.screenshot({ path: '/tmp/stack-' + i + '.png' })
      }
      y += size
      if (i === sizes.length - 1) break
      await scroll(y - height * 0.75)
      const early = await blur(panel)
      await scroll(y - height / 2)
      const midway = await blur(panel)
      assert.ok(early > 0 && midway > early)
      assert.equal(await filter(panels.nth(i + 1)), 'none')
      if (process.env.CAPTURE && width === 1440 && i === 0) {
        await page.screenshot({ path: '/tmp/portfolio-overlap.png' })
      }
      const bottom = await panel.evaluate(el => el.getBoundingClientRect().bottom)
      assert.ok(Math.abs(bottom - height) < 2, 'pin ' + i + ' bottom ' + bottom)
      const visible = await page.evaluate(() => [0.25, 0.75].map(fraction =>
        document.elementFromPoint(innerWidth / 2, innerHeight * fraction).closest('section')?.id))
      assert.deepEqual(visible, await panels.evaluateAll((nodes, index) =>
        nodes.slice(index, index + 2).map(el => el.id), i))
    }
  }

  await scroll(495)
  const strong = await blur(panels.first())
  await scroll(165)
  assert.ok(strong > await blur(panels.first()))
  await page.emulateMedia({ reducedMotion: 'reduce' })
  assert.equal(await filter(panels.first()), 'none')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await scroll(0)
  assert.equal(await filter(panels.first()), 'none')

  const projectEnd = () => panels.evaluateAll(nodes => nodes[0].offsetHeight + nodes[1].offsetHeight - innerHeight)
  const projectScroll = await projectEnd()
  await scroll(projectScroll)
  await page.locator('.project summary').first().click()
  await scroll(await projectEnd())
  const exposed = await page.locator('.project details[open] p').last().evaluate(el => {
    const rect = el.getBoundingClientRect()
    return document.elementFromPoint(rect.x + 8, rect.y + 8) === el
  })
  assert.ok(exposed)
  await scroll(projectScroll)
  await page.locator('.project summary').first().click()
  await scroll(0)
  await page.locator('nav a[href="#achievements"]').click()
  await page.waitForFunction(() => Math.abs(document.querySelector('#achievements').getBoundingClientRect().top) < 1)
  await page.locator('.awards a').first().focus()
  await page.keyboard.press('Shift+Tab')
  await page.waitForFunction(() => {
    const el = document.activeElement
    const rect = el.getBoundingClientRect()
    return el.id === 'resume' && el.contains(document.elementFromPoint(rect.x + 8, rect.y + 8))
  })
  await page.keyboard.press('Tab')
  await page.locator('.credentials summary').click()
  await page.locator('.credentials li').last().waitFor({ state: 'visible' })
  await page.locator('.credentials').evaluate(el => Promise.all(el.getAnimations({ subtree: true }).map(a => a.finished)))
  const end = await panels.evaluateAll(nodes => nodes.slice(0, 4).reduce((sum, el) => sum + el.getBoundingClientRect().height, 0))
  await scroll(end - 660)
  const last = page.locator('.credentials a').last()
  await last.click({ timeout: 4000 })
  await page.keyboard.press('Escape')
  await page.locator('footer a').click()
  await page.waitForFunction(() => scrollY === 0)
  await page.setViewportSize({ width: 390, height: 800 })
  assert.ok(await panels.evaluateAll(nodes => nodes.every(n => getComputedStyle(n).position === 'static' && getComputedStyle(n).filter === 'none')))
  await page.close()
  console.log('Desktop stacking, gallery expansion, anchor navigation and mobile flow passed')
}
