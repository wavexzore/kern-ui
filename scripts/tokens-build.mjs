import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { CSS_OUT, FIGMA_OUT, TS_OUT, loadTokens, renderCss, renderFigma, renderTs } from './lib/tokens.mjs'

const tokens = loadTokens()
const outputs = [
  [CSS_OUT, renderCss(tokens)],
  [TS_OUT, renderTs(tokens)],
  [FIGMA_OUT, renderFigma(tokens)],
]

for (const [path, content] of outputs) {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, content)
  console.log(`写出 ${path}`)
}
console.log(`tokens:build OK (${tokens.length} tokens, ${new Set(tokens.map((t) => t.group)).size} 组)`)
