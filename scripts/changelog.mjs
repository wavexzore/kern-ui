import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'

// 从上一个 tag 起到 HEAD 的提交按类型归集，写入 CHANGELOG.md（不联网、不调用 API）
const tags = execFileSync('git', ['tag', '--sort=-v:refname'], { encoding: 'utf8' }).trim().split('\n').filter(Boolean)
const last = tags[0]
const range = last ? `${last}..HEAD` : 'HEAD'
const log = execFileSync('git', ['log', range, '--pretty=%s%x09%b%x00'], { encoding: 'utf8' })
const version = JSON.parse(readFileSync('packages/kern-ui/package.json', 'utf8')).version

const GROUPS = { feat: '新功能', fix: '修复', refactor: '重构', test: '测试', docs: '文档' }
const buckets = new Map(Object.keys(GROUPS).map((k) => [k, []]))
const other = []

for (const chunk of log.split('\0').filter((c) => c.trim())) {
  const [subject] = chunk.split('\t')
  const m = subject.match(/^\[(feat|fix|refactor|test|docs)\]\s+(.*)$/)
  if (!m) { other.push(subject.trim()); continue }
  buckets.get(m[1]).push(m[2].trim())
}

const lines = [`## v${version}`, '']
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
// 重跑同一版本时替换旧段落而不是叠加
const rest = (() => {
  if (!previous.startsWith(`## v${version}`)) return previous
  const nextHeading = previous.indexOf('\n## v', 1)
  return nextHeading === -1 ? '' : previous.slice(nextHeading + 1)
})()
writeFileSync('CHANGELOG.md', lines.join('\n') + (rest ? `\n${rest}` : ''))
console.log(`CHANGELOG.md 已更新（v${version}，${range}）`)
