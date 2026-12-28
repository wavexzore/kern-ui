// 0.5% 容差：跨机器字体抗锯齿差异不应算回归；高度变化仍由尺寸比对兜住
import { expect, test } from '@playwright/test'
import { registry } from '../../packages/kern-ui/src/registry'
import { pageRoutes } from '../src/routes/pages'

const widths = [1440, 1024, 390]
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-02T10:00:00+08:00'))
})

for (const e of registry) {
  for (const width of widths) {
    test(`visual ${e.slug} ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(`/guide/components/${e.slug}`)
      await page.locator('.kern-doc > article > h1').first().waitFor()
      await page.waitForFunction(() => {
        const stages = [...document.querySelectorAll('.kern-demo__stage')]
        return stages.length >= 2 && stages.every((s) => !/Loading|加载中/.test(s.textContent ?? ''))
      })
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(150)
      await expect(page).toHaveScreenshot(`${e.slug}-${width}.png`, { fullPage: true, maxDiffPixelRatio: 0.005 })
    })
  }
}

for (const width of widths) {
  test(`visual landing ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await page.locator('.kern-landing h1').waitFor()
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(200)
    await expect(page).toHaveScreenshot(`landing-${width}.png`, { fullPage: true, maxDiffPixelRatio: 0.005 })
  })
}

for (const [path] of pageRoutes) {
  test(`overflow ${path}`, async ({ page }) => {
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(path)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      expect(overflow).toBeLessThanOrEqual(1)
    }
  })
}
