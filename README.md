# Kern UI 组件库

独立的 UI 组件工程，目标是沉淀一整套可复用组件与组件指南，供 `AIProxyV3/web2` 等控制台迁移使用。详细方案、契约和验证记录在 `docs/todo/kern-ui-组件库与组件指南/`。

## 与 `AIProxyV3` 的关系

- 本仓库只负责组件、文档与门禁，不接后端。
- 业务控制台仍由 `AIProxyV3/web2` 承载；迁移时从本仓库导入组件。
- `web2` 的 classic `/guide/components*` 已 redirect 到旧指南 `/guide`。

## 命名

- 包名 `kern-ui`，CSS 前缀 `kern-`，Provider 为 `KernProvider`。
- 组件按角色精确命名（`Trigger`、`TextField`、`ComboBox`、`Modal`、`RecordTable` 等）。
- 旧组件 slug 保留前端 redirect，例如 `/guide/components/button` → `/guide/components/trigger`。

## 命令

```bash
npm install
npm run dev          # http://localhost:5173
npm run lint
npm run test
npm run gen:demos    # 重新生成 demo 索引
npm run check:kern     # 扫描页面裸控件与 hex（`check:ui` 为兼容别名）
npm run test:e2e -- a11y
npm run test:e2e -- visual
npm run build
```

首次跑视觉测试前先安装浏览器：`npx playwright install chromium`。

## 结构

| 路径 | 用途 |
|---|---|
| `src/styles/tokens.css` | 唯一 token 源 |
| `src/kern` | 唯一组件实现层；页面禁止重写控件 |
| `src/kern/registry.ts` | 组件元数据与文档索引 |
| `src/kern/api/*.api.ts` | 手写 API 契约，供文档与契约测试 |
| `src/guide` | 46 个文档页、demo、双语内容 |
| `src/pages` | 66 个样例页（list/detail/settings/analytics/form） |
| `e2e` | axe 与三档视觉/溢出基线 |
| `scripts` | demo 索引生成、`check:kern` 门禁 |

## 边界

- 组件不得 import router/store/query/i18n/api；文案通过 `KernProvider` labels 注入。
- 页面只组合 `@/kern`，不得出现裸 `button/table/input/select/dialog`、`window.confirm` 或 hex。
- 新组件先提 RFC（`docs/.../12-新组件RFC模板.md`），再改 `07` API，最后实现。
- 文档与组件同 PR；zh/en 必须 parity；每个组件 ≥2 demo、≥1 测试、三档基线。

## 已知限制

- 66 页为同构样例 fixtures，真实业务数据/权限接线未在本功能内完成。
- 无暗色；通用 `Drawer` 属 P2。
- MDX 与视觉基线依赖本地构建链。
