import { execFileSync } from 'node:child_process'
import { chmodSync } from 'node:fs'

execFileSync('git', ['config', 'core.hooksPath', 'scripts/git-hooks'], { stdio: 'inherit' })
chmodSync('scripts/git-hooks/pre-push', 0o755)
console.log('已启用仓库内 git hooks（core.hooksPath=scripts/git-hooks）。撤销：git config --unset core.hooksPath')
