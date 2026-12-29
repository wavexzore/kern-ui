import { readFileSync } from 'node:fs'

export const SOURCE = 'tokens/core.json'
export const CSS_OUT = 'packages/kern-ui/src/styles/tokens.css'
export const TS_OUT = 'packages/kern-ui/src/styles/tokens.ts'
export const FIGMA_OUT = 'build/figma/variables.json'

const GROUPS = ['surface', 'line', 'ink', 'accent', 'signal', 'focus', 'font', 'fontSize', 'size', 'space', 'shape', 'z', 'motion']
const TYPES = ['color', 'fontFamily', 'dimension', 'shadow', 'duration', 'cubicBezier']

const FIGMA_COLLECTION = {
  surface: 'Surface', line: 'Line', ink: 'Ink', accent: 'Accent', signal: 'Signal',
  focus: 'Focus', font: 'Font family', fontSize: 'Type scale', size: 'Size',
  space: 'Space', shape: 'Shape', z: 'Z index', motion: 'Motion',
}
const FIGMA_TYPE = { color: 'COLOR', dimension: 'FLOAT', fontFamily: 'STRING', shadow: 'STRING', duration: 'STRING', cubicBezier: 'STRING' }

export function loadTokens() {
  const raw = JSON.parse(readFileSync(SOURCE, 'utf8'))
  const list = raw.tokens
  const problems = []
  const seen = new Set()

  for (const [i, t] of list.entries()) {
    if (!/^--[a-z0-9][a-z0-9-]*$/.test(t.name ?? '')) problems.push(`#${i} 变量名非法: ${t.name}`)
    if (seen.has(t.name)) problems.push(`重复变量: ${t.name}`)
    seen.add(t.name)
    if (!GROUPS.includes(t.group)) problems.push(`${t.name} 分组非法: ${t.group}`)
    if (!TYPES.includes(t.type)) problems.push(`${t.name} 类型非法: ${t.type}`)
    if (typeof t.value !== 'string' || !t.value.trim()) problems.push(`${t.name} 值为空`)
    if (t.type === 'color' && !/^#[0-9a-fA-F]{6}$/.test(t.value) && !/^rgba?\([\d.,\s]+\)$/.test(t.value)) problems.push(`${t.name} 颜色须为 hex 或 rgb(a): ${t.value}`)
  }
  if (problems.length) throw new Error(`tokens/core.json 校验失败:\n- ${problems.join('\n- ')}`)
  return list
}

export const HEADER = `/* 由 tokens/core.json 生成，勿手改。改源后执行 npm run tokens:build */\n`

export function renderCss(tokens) {
  const out = [HEADER + ':root {']
  let group = null
  for (const t of tokens) {
    if (t.group !== group) { if (group) out.push(''); group = t.group }
    out.push(`  ${t.name}: ${t.value};`)
  }
  out.push('}')
  out.push('@media (prefers-reduced-motion: reduce) { :root { --duration: .01ms } }')
  return out.join('\n') + '\n'
}

export function renderTs(tokens) {
  const out = [`${HEADER}// 供 TS 侧读取；CSS 消费仍走 var(--*)`]
  out.push('export const tokens = {')
  for (const t of tokens) out.push(`  ${JSON.stringify(t.name)}: ${JSON.stringify(t.value)},`)
  out.push('} as const')
  out.push('')
  out.push(`export type TokenName = keyof typeof tokens`)
  return out.join('\n') + '\n'
}

function hexToRgba(hex) {
  const n = parseInt(hex.slice(1), 16)
  return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255, a: 1 }
}

function parseColor(value) {
  if (value.startsWith('#')) return hexToRgba(value)
  const [r, g, b, a = '1'] = value.slice(value.indexOf('(') + 1, -1).split(',').map((s) => s.trim())
  return { r: Number(r) / 255, g: Number(g) / 255, b: Number(b) / 255, a: Number(a) }
}

export function renderFigma(tokens) {
  const collections = new Map()
  for (const t of tokens) {
    const collection = FIGMA_COLLECTION[t.group]
    if (!collections.has(collection)) collections.set(collection, { name: collection, modes: ['Light'], variables: [] })
    const variable = { name: t.name.replace(/^--/, ''), type: FIGMA_TYPE[t.type], cssVar: t.name }
    if (t.type === 'color') { variable.hex = t.value; variable.value = parseColor(t.value) }
    else if (t.type === 'dimension') { variable.value = parseFloat(t.value); variable.unit = t.value.replace(/[\d.\s]/g, '') || 'px' }
    else variable.value = t.value
    collections.get(collection).variables.push(variable)
  }
  return JSON.stringify({
    note: 'Figma Variables 导入清单，由 tokens/core.json 生成。变量名以 collection 名称为命名空间。',
    generatedFrom: SOURCE,
    count: tokens.length,
    collections: [...collections.values()],
  }, null, 2) + '\n'
}
