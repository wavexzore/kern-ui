import { copyFileSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'

// 样式产物随包发布，放在 dist 内保持与源码同名相对路径
for (const name of ['kern.css', 'styles/tokens.css']) {
  const target = `dist/${name}`
  mkdirSync(dirname(target), { recursive: true })
  copyFileSync(`src/${name}`, target)
  console.log(`复制 src/${name} → ${target}`)
}
