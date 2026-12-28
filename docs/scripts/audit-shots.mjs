import { readFileSync } from 'node:fs'
import { chromium } from 'playwright'
const slugs = [...readFileSync('../packages/kern-ui/src/registry.ts', 'utf8').matchAll(/slug: '([a-z-]+)'/g)].map((m) => m[1])
const b = await chromium.launch()
for (const slug of slugs) {
  const p = await b.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 })
  await p.goto('http://localhost:5173/guide/components/' + slug, { waitUntil: 'networkidle' })
  await p.waitForTimeout(250)
  const stages = p.locator('.kern-demo__stage')
  for (let i = 0; i < await stages.count(); i++) await stages.nth(i).screenshot({ path: `preview/audit/${slug}-${i}.png` })
  await p.close()
}
await b.close()
