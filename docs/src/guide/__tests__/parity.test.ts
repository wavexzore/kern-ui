import { readdirSync, readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { registry } from '@wavexzore/kern-ui/registry'

const guides = ['design-principles','tokens','typography-density','quick-start','forms','data-table','overlays-toast','accessibility','i18n','testing','contributing']

test('zh/en component docs are in parity', () => {
  for (const e of registry) {
    const zh = readFileSync(`zh-CN/component/${e.slug}.mdx`, 'utf8')
    const en = readFileSync(`en/component/${e.slug}.mdx`, 'utf8')
    expect(zh.length).toBeGreaterThan(200); expect(en.length).toBeGreaterThan(200)
    const demos = (s: string) => [...s.matchAll(/<Demo id="([^"]+)"/g)].map((m) => m[1]).sort()
    expect(demos(en)).toEqual(demos(zh))
    expect(readFileSync(`../packages/kern-ui/src/api/${e.slug}.api.ts`, 'utf8')).toContain('en:')
  }
})

test('guide articles exist in both locales', () => {
  for (const g of guides) {
    expect(readFileSync(`zh-CN/guide/${g}.mdx`, 'utf8').length).toBeGreaterThan(100)
    expect(readFileSync(`en/guide/${g}.mdx`, 'utf8').length).toBeGreaterThan(100)
  }
  expect(readdirSync('zh-CN/guide')).toHaveLength(11)
})
