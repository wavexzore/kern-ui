import { existsSync, readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { registry } from '@wavexzore/kern-ui/registry'
import { PAGES } from '../../../scripts/counts'

const guides = ['design-principles', 'tokens', 'typography-density', 'quick-start', 'forms', 'data-table', 'overlays-toast', 'accessibility', 'i18n', 'testing', 'contributing']

test(`${PAGES} documentation pages are routable and present`, () => {
  expect(registry.length + guides.length + 1).toBe(PAGES)
  for (const entry of registry) expect(existsSync(`zh-CN/component/${entry.slug}.mdx`)).toBe(true)
  for (const guide of guides) expect(existsSync(`zh-CN/guide/${guide}.mdx`)).toBe(true)
})

test('app exposes overview, component and guide routes', () => {
  const app = readFileSync('src/App.tsx', 'utf8')
  expect(app).toContain('path="/guide/components"')
  expect(app).toContain('path="/guide/components/:slug"')
  expect(app).toContain('path="/guide/:slug"')
})

test('every Demo reference resolves to a real demo file', () => {
  const docs = [
    ...registry.flatMap((e) => [`zh-CN/component/${e.slug}.mdx`, `en/component/${e.slug}.mdx`]),
    ...guides.flatMap((g) => [`zh-CN/guide/${g}.mdx`, `en/guide/${g}.mdx`]),
  ]
  for (const file of docs) {
    const slug = file.split('/').at(-1)!.replace(/\.mdx$/, '')
    for (const match of readFileSync(file, 'utf8').matchAll(/<Demo id="([^"]+)"/g)) {
      const id = match[1].includes('/') ? match[1] : `${slug}/${match[1]}`
      expect(existsSync(`examples/${id}.demo.tsx`), `${file} -> ${id}`).toBe(true)
    }
  }
})
