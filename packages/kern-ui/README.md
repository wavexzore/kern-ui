# @wavexzore/kern-ui

面向控制台的高密度 React 组件库。34 个契约驱动组件，token 化样式，axe 无障碍门禁；控制台产品生态共用，不依赖 `docs/`。

完整说明与组件目录见仓库主页：https://github.com/wavexzore/kern-ui

## 安装

包发在 GitHub Packages，需先指向该仓库并带上 `read:packages` 的令牌：

```ini
# .npmrc
@wavexzore:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NPM_TOKEN}
```

```bash
npm i @wavexzore/kern-ui
```

## 使用

```tsx
import { KernProvider } from '@wavexzore/kern-ui'
import { Trigger } from '@wavexzore/kern-ui'
import '@wavexzore/kern-ui/kern.css'
import '@wavexzore/kern-ui/styles/tokens.css'

export function App() {
  return (
    <KernProvider>
      <Trigger variant="primary" size="md">保存</Trigger>
    </KernProvider>
  )
}
```

组件受控、无内建取数；样式值全部来自 CSS 变量，覆盖变量即可换肤，不改组件。

## 组件与契约

34 个组件，每个都有 `src/api/` 里的状态、允许 token 与禁止项契约。Figma 库与代码一一对账，变体名等于契约 state id。

## 开发

| 路径 | 说明 |
|---|---|
| `src/index.ts` | 组件与工具入口 |
| `src/components/` | 34 个组件实现 |
| `src/api/` | 手写组件 API 契约 |
| `src/lib/`、`src/patterns/` | 工具函数与组合模式 |
| `src/provider.tsx`、`src/hosts.tsx` | `KernProvider` / Toast / Confirm 宿主 |
| `src/registry.ts` | 组件元数据与文档索引 |
| `src/styles/tokens.css`、`src/kern.css` | design tokens 与组件样式 |
| `src/__tests__/` | 行为测试、API 契约测试、registry 测试 |

```bash
npm run test -w packages/kern-ui
npm run typecheck -w packages/kern-ui
```

样例与文档见仓库 `docs/`。
