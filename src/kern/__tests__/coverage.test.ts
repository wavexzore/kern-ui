import { existsSync, readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { registry } from '../registry'

const delegates: Record<string, string[]> = {
  'text-area': ['src/kern/components/text-field.tsx'],
  'page-header': ['src/kern/components/layout.tsx'],
  toolbar: ['src/kern/components/layout.tsx'],
  panel: ['src/kern/components/layout.tsx'],
  metric: ['src/kern/components/layout.tsx'],
  toast: ['src/kern/hosts.tsx', 'src/kern/lib/toast.ts'],
}

test('registry is complete and documented', () => {
  expect(registry).toHaveLength(34)
  const slugs = new Set<string>()
  const index = readFileSync('src/kern/index.ts', 'utf8')
  for (const e of registry) {
    expect(slugs.has(e.slug)).toBe(false); slugs.add(e.slug)
    expect(e.slug).toMatch(/^[a-z][a-z0-9-]*$/)
    expect(existsSync(e.file)).toBe(true)
    const api = `src/kern/api/${e.slug}.api.ts`
    expect(existsSync(api)).toBe(true)
    expect(e.api.props.length).toBeGreaterThan(0)
    for (const p of e.api.props) {
      expect(p.description.zh.length).toBeGreaterThan(0)
      expect(p.description.en.length).toBeGreaterThan(0)
      let impl = readFileSync(e.file, 'utf8')
      for (const f of delegates[e.slug] ?? []) impl += readFileSync(f, 'utf8')
      if (!impl.includes(p.name)) expect(impl).toContain('...props')
    }
    for (const locale of ['zh-CN', 'en']) {
      const mdx = `src/guide/content/${locale}/${e.slug}.mdx`
      expect(existsSync(mdx)).toBe(true)
      const text = readFileSync(mdx, 'utf8')
      expect(text.length).toBeGreaterThan(200)
      expect(text).toMatch(/<Demo id="[^"]+" \/>/)
      const ids = [...text.matchAll(/<Demo id="([^"]+)"/g)].map((m) => m[1])
      expect(ids.length).toBeGreaterThanOrEqual(2)
      for (const id of ids) expect(e.demos).toContain(id)
    }
    for (const d of e.demos) expect(existsSync(`src/guide/demos/${e.slug}/${d}.demo.tsx`)).toBe(true)
    expect(existsSync(`src/kern/__tests__/${e.slug}.test.tsx`)).toBe(true)
    expect(index).toContain(`components/${e.slug}`)
    if (e.interactive) expect(e.a11y.keyboard.length).toBeGreaterThan(0)
  }
})
