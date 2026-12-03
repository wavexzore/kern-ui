import { readdirSync, statSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const targetArg = process.argv.slice(2).filter((x) => !x.startsWith('-'))
const root = 'src'
const skip = ['kern/', 'guide/', 'api/', 'lib/', 'test/']
const files = []
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) { if (!skip.some((s) => (p.replace(/\\/g, '/') + '/').includes('/' + s))) walk(p); continue }
    if (!/\.(tsx|ts)$/.test(name) || /\.(test|api)\.tsx?$/.test(name)) continue
    files.push(p)
  }
}
walk(root)
const selected = targetArg.length ? files.filter((f) => targetArg.some((t) => f.includes(t))) : files
const rules = [
  [/<button\b/g, 'bare <button>'],
  [/<select\b/g, 'bare <select>'],
  [/<dialog\b/g, 'bare <dialog>'],
  [/<input\b(?![\s\S]{0,80}type="hidden")/g, 'bare <input>'],
  [/<table\b/g, 'bare <table>'],
  [/window\.confirm\(|window\.alert\(|[^.\w]alert\(/g, 'native confirm/alert'],
  [/#[0-9a-fA-F]{3,8}\b/g, 'hex color'],
  [/@\/components\/cv2/g, 'web2 cv2 import'],
]
let errors = 0
for (const f of selected) {
  const text = readFileSync(f, 'utf8')
  for (const [re, label] of rules) {
    const m = text.match(re)
    if (m) { console.error(`${f}: ${label} (${m.length})`); errors += m.length }
  }
  if (/className="kern-/.test(text)) console.warn(`${f}: static kern- class (warn)`)
}
console.log(`check:kern ${errors ? 'FAIL' : 'PASS'} (${selected.length} files)`)
process.exit(errors ? 1 : 0)
