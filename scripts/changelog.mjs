import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'

// 从上一个（HEAD 可达的）tag 起到 HEAD 的提交按类型归集，写入 CHANGELOG.md（不联网、不调用 API）
const tags = execFileSync('git', ['tag', '--sort=-v:refname'], { encoding: 'utf8' })
  .trim()
  .split('\n')
  .filter((t) => /^v\d+\.\d+\.\d+$/.test(t))

const isAncestor = (tag) => {
  try {
    execFileSync('git', ['merge-base', '--is-ancestor', tag, 'HEAD'])
    return true
  } catch {
    return false
  }
}

const last = tags.find(isAncestor) ?? null
const range = last ? `${last}..HEAD` : 'HEAD'
const log = execFileSync('git', ['log', range, '--pretty=%s%x00'], { encoding: 'utf8' })
const version = JSON.parse(readFileSync('packages/kern-ui/package.json', 'utf8')).version

// >0 表示包版本高于上一个 tag；否则这一节只是待发内容，不能冒充新版本
const compare = (a, b) => {
  const pa = a.split('.').map(Number)
  const pb = b.split('.').map(Number)
  for (let i = 0; i < 3; i += 1) if (pa[i] !== pb[i]) return pa[i] - pb[i]
  return 0
}
const ahead = last ? compare(version, last.slice(1)) > 0 : true
const HEADING = ahead ? `## v${version}` : '## 未发布'
if (!ahead && last) {
  console.warn(`包版本 v${version} 未高于 tag ${last}，本次记在「未发布」下；发版前请先提版本号`)
}

const GROUPS = { feat: '新功能', fix: '修复', refactor: '重构', test: '测试', docs: '文档' }
const buckets = new Map(Object.keys(GROUPS).map((k) => [k, []]))
const other = []

for (const chunk of log.split('\0').filter((c) => c.trim())) {
  const subject = chunk.trim()
  const m = subject.match(/^\[(feat|fix|refactor|test|docs)\]\s+(.+)$/)
  if (!m) { other.push(subject); continue }
  buckets.get(m[1]).push(m[2].trim())
}

const lines = [HEADING, '']
if (last) lines.push(`自 \`${last}\` 起。`, '')
for (const [type, items] of buckets) {
  if (!items.length) continue
  lines.push(`### ${GROUPS[type]}`, '')
  for (const item of items) lines.push(`- ${item}`)
  lines.push('')
}
if (other.length) {
  lines.push('### 其他', '')
  for (const item of other) lines.push(`- ${item}`)
  lines.push('')
}

const previous = (() => { try { return readFileSync('CHANGELOG.md', 'utf8') } catch { return '' } })()
// 重跑同一段时替换旧段落而不是叠加
const rest = (() => {
  if (!previous.startsWith(HEADING)) return previous
  const nextHeading = previous.indexOf('\n## ', 1)
  return nextHeading === -1 ? '' : previous.slice(nextHeading + 1)
})()
writeFileSync('CHANGELOG.md', lines.join('\n') + (rest ? `\n${rest}` : ''))
console.log(`CHANGELOG.md 已更新（v${version}，${range}）`)
