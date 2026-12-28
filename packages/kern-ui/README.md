# kern-ui

Kern UI 组件库（代码包）。不依赖 `docs/`，可被 `AIProxyV3/web2` 等控制台直接复用。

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

样例与文档见 `../docs/`。
