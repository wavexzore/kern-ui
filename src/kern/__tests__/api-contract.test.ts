import { readFileSync } from 'node:fs'
import { Project } from 'ts-morph'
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

test('registry API props exist on their component props type', () => {
  const project = new Project({ tsConfigFilePath: 'tsconfig.app.json', skipAddingFilesFromTsConfig: true })
  for (const entry of registry) {
    const files = [entry.file, ...(delegates[entry.slug] ?? [])]
    const names = new Set<string>()
    for (const file of files) {
      const source = project.addSourceFileAtPath(file)
      for (const alias of source.getTypeAliases()) {
        for (const prop of alias.getType().getProperties()) names.add(prop.getName())
      }
      for (const iface of source.getInterfaces()) {
        for (const prop of iface.getType().getProperties()) names.add(prop.getName())
      }
    }
    const missing = entry.api.props.map((p) => p.name).filter((name) => !names.has(name))
    expect({ slug: entry.slug, missing }).toEqual({ slug: entry.slug, missing: [] })
    expect(readFileSync(`src/kern/api/${entry.slug}.api.ts`, 'utf8')).toContain('en:')
  }
}, 20000)
