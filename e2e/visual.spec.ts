import { expect, test } from '@playwright/test'
import { registry } from '../src/kern/registry'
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
        return stages.length >= 2 && stages.every((s) => !s.textContent?.includes('Loading'))
      })
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(150)
      await expect(page).toHaveScreenshot(`${e.slug}-${width}.png`, { fullPage: true, maxDiffPixelRatio: 0.001 })
    })
  }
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
