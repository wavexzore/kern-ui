import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { CSS_OUT, TS_OUT, FIGMA_OUT, loadTokens, renderCss, renderFigma, renderTs } from './lib/tokens.mjs'

const tokens = loadTokens()
const errors = []

// 1) 生成物是否与源同步
const expected = [[CSS_OUT, renderCss(tokens)], [TS_OUT, renderTs(tokens)], [FIGMA_OUT, renderFigma(tokens)]]
for (const [path, content] of expected) {
  let actual
  try { actual = readFileSync(path, 'utf8') } catch { errors.push(`${path} 缺失，先跑 npm run tokens:build`); continue }
  if (actual !== content) errors.push(`${path} 与源漂移（被手改或忘记重建）`)
}

// 2) CSS 里的 var 集合必须与源完全一致
let css = ''
try { css = readFileSync(CSS_OUT, 'utf8') } catch { /* 已在上面报缺 */ }
const declared = new Set([...css.matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1]))
const sourced = new Set(tokens.map((t) => t.name))
for (const name of sourced) if (!declared.has(name)) errors.push(`源里有但 CSS 缺: ${name}`)
for (const name of declared) if (!sourced.has(name)) errors.push(`CSS 里有但源缺: ${name}`)

// 3) 组件与样式层不得写裸色值
const RAW_COLOR = /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/g
const scanDirs = ['packages/kern-ui/src/components', 'packages/kern-ui/src/lib']
const files = []
function walk(dir) {
  let entries
  try { entries = readdirSync(dir) } catch { return }
  for (const name of entries) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) { walk(p); continue }
    if (/\.(tsx?|css)$/.test(name)) files.push(p)
  }
}
for (const dir of scanDirs) walk(dir)
files.push('packages/kern-ui/src/kern.css')

for (const file of files) {
  const text = readFileSync(file, 'utf8')
  const hits = text.match(RAW_COLOR)
  if (hits) errors.push(`${file}: 裸色值 ${hits.length} 处 (${[...new Set(hits)].slice(0, 4).join(' ')})`)
}

// 4) 浮层选择器不得写裸 z-index；页内 chrome 走显式豁免
const OVERLAY_SELECTORS = ['.kern-popover', '.kern-menu', '.kern-combo-box__content', '.kern-modal', '.kern-palette', '.kern-toast-region', '#kern-overlay-root']
const CHROME_EXEMPT = ['.kern-watermark__layer', '.kern-watermark__body', '.kern-record-table thead th', '.kern-record-table__actions', '.kern-bulk-action-bar', '.kern-savebar', '.kern-topbar', '.kern-docs__header', '.kern-side[data-open=true]', '.kern-scrim[data-open=true]', '.kern-docs__side[data-open=true]', '.kern-docs__scrim[data-open=true]']
const kernCss = readFileSync('packages/kern-ui/src/kern.css', 'utf8').split('\n')
for (const [i, line] of kernCss.entries()) {
  if (!/z-index:\s*\d/.test(line)) continue
  const isOverlay = OVERLAY_SELECTORS.some((sel) => line.includes(sel + '{') || line.includes(sel + ',') || line.includes(sel + ' ') || line.startsWith(sel))
  const isExempt = line.startsWith('@media') || CHROME_EXEMPT.some((sel) => line.startsWith(sel))
  if (isOverlay && !isExempt) errors.push(`kern.css:${i + 1} 浮层选择器写了裸 z-index (${line.slice(0, 50)})`)
  else if (!isOverlay && !isExempt) errors.push(`kern.css:${i + 1} 未豁免的裸 z-index (${line.slice(0, 50)})`)
}

if (errors.length) {
  console.error(`tokens:check FAIL\n- ${errors.join('\n- ')}`)
  process.exit(1)
}
console.log(`tokens:check PASS (${tokens.length} tokens, 生成物同步, ${files.length} 文件无裸色值)`)
