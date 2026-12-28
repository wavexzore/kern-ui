import { readdirSync, statSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const targetArg = process.argv.slice(2).filter((x) => !x.startsWith('-'))
// 拆分 workspace 后样例在 docs/examples、组件在 packages/kern-ui/src，两处都必须扫
const roots = ['examples', 'src', '../packages/kern-ui/src/components', '../packages/kern-ui/src/lib']
const skip = ['/__tests__/', '/api/', '/test/', '/guide/content/', '/node_modules/']
const files = []
function walk(dir) {
  let names
  try { names = readdirSync(dir) } catch { return }
  for (const name of names) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) { if (!skip.some((s) => (p.replace(/\\/g, '/') + '/').includes(s))) walk(p); continue }
    if (!/\.(tsx|ts)$/.test(name) || /\.(test|api)\.tsx?$/.test(name)) continue
    files.push(p)
  }
}
for (const root of roots) walk(root)
const selected = targetArg.length ? files.filter((f) => targetArg.some((t) => f.includes(t))) : files
// 库本体与指南内部就是原语实现，只查 hex 与 cv2；页面与样例才要求不裸写控件
const commonRules = [
  [/#[0-9a-fA-F]{3,8}\b/g, 'hex color'],
  [/@\/components\/cv2/g, 'web2 cv2 import'],
]
const pageRules = [
  [/<button\b/g, 'bare <button>'],
  [/<select\b/g, 'bare <select>'],
  [/<dialog\b/g, 'bare <dialog>'],
  [/<input\b(?![\s\S]{0,80}type="hidden")/g, 'bare <input>'],
  [/<table\b/g, 'bare <table>'],
  [/window\.confirm\(|window\.alert\(|[^.\w]alert\(/g, 'native confirm/alert'],
]
const isPrimitiveLayer = (f) => f.startsWith('../packages/') || f.startsWith('src/guide/')
const rulesFor = (f) => (isPrimitiveLayer(f) ? commonRules : [...commonRules, ...pageRules])
let errors = 0
for (const f of selected) {
  const text = readFileSync(f, 'utf8')
  for (const [re, label] of rulesFor(f)) {
    const m = text.match(re)
    if (m) { console.error(`${f}: ${label} (${m.length})`); errors += m.length }
  }
  if (/className="kern-[a-z-]+"/.test(text)) console.warn(`${f}: static kern- class (warn)`)
}
console.log(`check:kern ${errors ? 'FAIL' : 'PASS'} (${selected.length} files)`)
process.exit(errors ? 1 : 0)
