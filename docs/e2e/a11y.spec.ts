import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { registry } from '../../packages/kern-ui/src/registry'
import { pageRoutes } from '../src/routes/pages'

const guides = ['design-principles','tokens','typography-density','quick-start','forms','data-table','overlays-toast','accessibility','i18n','testing','contributing']

async function scan(page: import('@playwright/test').Page, path: string) {
  await page.goto(path)
  await page.waitForTimeout(120)
  const first = page.locator('.kern-demo__stage button:not([disabled])').first()
  if (await first.count()) { await first.click({ force: true, timeout: 2000 }).catch(() => undefined); await page.waitForTimeout(200) }
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze()
  const bad = result.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
  expect(bad.map((v) => `${v.id}: ${v.nodes.length} ${v.nodes[0]?.html ?? ''}`)).toEqual([])
}

test('mobile docs drawer axe', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/guide/components')
  await page.locator('.kern-docs__menu').click()
  await page.waitForTimeout(200)
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze()
  const bad = result.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
  expect(bad.map((v) => `${v.id}: ${v.nodes.length} ${v.nodes[0]?.html ?? ''}`)).toEqual([])
})

test('overview and guides axe', async ({ page }) => {
  await scan(page, '/guide/components')
  for (const g of guides) await scan(page, `/guide/${g}`)
})

for (const e of registry) {
  test(`axe ${e.slug}`, async ({ page }) => { await scan(page, `/guide/components/${e.slug}`) })
}

for (const [path] of pageRoutes) {
  test(`axe page ${path}`, async ({ page }) => { await scan(page, path) })
}
