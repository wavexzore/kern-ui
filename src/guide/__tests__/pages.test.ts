import { existsSync, readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { registry } from '@/kern/registry'

const guides = ['design-principles', 'tokens', 'typography-density', 'quick-start', 'forms', 'data-table', 'overlays-toast', 'accessibility', 'i18n', 'testing', 'contributing']

test('46 documentation pages are routable and present', () => {
  expect(registry.length + guides.length + 1).toBe(46)
  for (const entry of registry) expect(existsSync(`src/guide/content/zh-CN/${entry.slug}.mdx`)).toBe(true)
  for (const guide of guides) expect(existsSync(`src/guide/content/guides/zh-CN/${guide}.mdx`)).toBe(true)
})

test('app exposes overview, component and guide routes', () => {
  const app = readFileSync('src/App.tsx', 'utf8')
  expect(app).toContain('path="/guide/components"')
  expect(app).toContain('path="/guide/components/:slug"')
  expect(app).toContain('path="/guide/:slug"')
})

test('every Demo reference resolves to a real demo file', () => {
  const docs = [
    ...registry.flatMap((e) => [`src/guide/content/zh-CN/${e.slug}.mdx`, `src/guide/content/en/${e.slug}.mdx`]),
    ...guides.flatMap((g) => [`src/guide/content/guides/zh-CN/${g}.mdx`, `src/guide/content/guides/en/${g}.mdx`]),
  ]
  for (const file of docs) {
    const parts = file.split('/')
    const owner = parts.at(-2)!
    const slug = owner === 'zh-CN' || owner === 'en' ? parts.at(-1)!.replace(/\.mdx$/, '') : owner
    for (const match of readFileSync(file, 'utf8').matchAll(/<Demo id="([^"]+)"/g)) {
      const id = match[1].includes('/') ? match[1] : `${slug}/${match[1]}`
      expect(existsSync(`src/guide/demos/${id}.demo.tsx`), `${file} -> ${id}`).toBe(true)
    }
  }
})
