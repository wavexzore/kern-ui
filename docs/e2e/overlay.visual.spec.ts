import { expect, test } from '@playwright/test'

const cases = [
  { slug: 'tooltip', surface: '[role=tooltip]', hover: true },
  { slug: 'popover', surface: '[role=dialog]', hover: false },
  { slug: 'dropdown', surface: '[role=menu]', hover: false },
  { slug: 'popconfirm', surface: '[role=alertdialog]', hover: false },
  { slug: 'modal', surface: '[role=dialog]', hover: false },
  { slug: 'date-field', surface: '.kern-popover', hover: false },
  { slug: 'row-action-menu', surface: '.kern-menu', hover: false, stage: 1, last: true },
]

const widths = [1440, 1024, 390]

for (const c of cases) {
  for (const width of widths) {
    test(`overlay ${c.slug} ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.clock.setFixedTime(new Date('2026-12-02T10:00:00+08:00'))
      await page.goto(`/guide/components/${c.slug}`)
      await page.locator('.kern-doc > article > h1').first().waitFor()
      await page.evaluate(() => document.fonts.ready)
      const stage = page.locator('.kern-demo__stage').nth(c.stage ?? 0)
      const trigger = c.last ? stage.locator('button:not([disabled])').last() : stage.locator('button:not([disabled])').first()
      if (c.hover) await trigger.hover()
      else await trigger.click({ force: true })
      const surface = page.locator(c.surface).first()
      await surface.waitFor({ state: 'visible' })
      await page.waitForTimeout(450)
      await expect(surface).toHaveScreenshot(`overlay-${c.slug}-${width}.png`, { maxDiffPixelRatio: 0.02 })
    })
  }
}
