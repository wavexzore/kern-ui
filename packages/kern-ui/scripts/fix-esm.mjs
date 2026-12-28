import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const ROOT = new URL('../dist/', import.meta.url)

async function walk(dir) {
  const out = []
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) out.push(...(await walk(full)))
    else out.push(full)
  }
  return out
}

const RELATIVE = /(from\s+|import\s*\()(['"])(\.{1,2}\/[^'"]+)\2/g

function fix(code) {
  return code.replace(RELATIVE, (all, lead, quote, spec) => {
    if (/\.(js|mjs|cjs|json|css)$/.test(spec)) return all
    return `${lead}${quote}${spec}.js${quote}`
  })
}

const files = (await walk(ROOT.pathname)).filter((f) => f.endsWith('.js') || f.endsWith('.d.ts'))
let changed = 0
for (const file of files) {
  const code = await readFile(file, 'utf8')
  const next = fix(code)
  if (next !== code) {
    await writeFile(file, next)
    changed += 1
  }
}
console.log(`fix-esm: ${changed}/${files.length} 个文件补上 .js 后缀`)
