// 一次性辅助脚本：列出每个 slug 的选择器与所用 token，供人工编写契约
import { readFileSync } from 'node:fs'

const registryText = readFileSync('packages/kern-ui/src/registry.ts', 'utf8')
const slugs = [...registryText.matchAll(/slug: '([a-z-]+)'/g)].map((m) => m[1])
const css = readFileSync('packages/kern-ui/src/kern.css', 'utf8').split('\n')
const members = (line) => line.slice(0, line.indexOf('{')).split(',').map((s) => s.trim())

for (const slug of slugs) {
  const prefix = `.kern-${slug}`
  const hits = new Set()
  const selectors = new Set()
  for (const line of css) {
    if (!line.includes('{')) continue
    for (const m of members(line)) {
      if (!m.startsWith(prefix)) continue
      selectors.add(m)
      for (const t of line.matchAll(/var\((--[a-z0-9-]+)\)/g)) hits.add(t[1])
    }
  }
  if (!selectors.size) { console.log(`${slug}\tNO-CSS`); continue }
  console.log(`${slug}\tTOKENS: ${[...hits].join(' ')}\n\tSEL: ${[...selectors].join(' | ')}`)
}

