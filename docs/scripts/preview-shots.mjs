// Usage: npm run dev, then `node scripts/preview-shots.mjs`. Outputs to preview/.
import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage({ deviceScaleFactor: 2 })
const shots = [
  ['landing', '/', 1440, 1000],
  ['overview', '/guide/components', 1440, 1000],
  ['component-doc', '/guide/components/trigger', 1440, 1000],
  ['guide', '/guide/design-principles', 1440, 1000],
  ['guide-data', '/guide/data-table', 1440, 1000],
  ['guide-forms', '/guide/forms', 1440, 1000],
  ['mobile-landing', '/', 390, 844],
  ['mobile-doc', '/guide/components/trigger', 390, 844],
]
for (const [name, path, width, height] of shots) {
  await page.setViewportSize({ width, height })
  await page.goto('http://localhost:5173' + path, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(300)
  await page.screenshot({ path: `preview/${name}.png` })
}
await page.setViewportSize({ width: 390, height: 844 })
await page.goto('http://localhost:5173/guide/components', { waitUntil: 'networkidle' })
await page.locator('.kern-docs__menu').click()
await page.waitForTimeout(250)
await page.screenshot({ path: 'preview/mobile-drawer.png' })
await browser.close()
console.log('preview written')
