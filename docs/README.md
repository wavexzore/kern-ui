# kern-ui docs

Kern UI 的文档与样例工程（`docs` workspace，包名 `kern-ui-docs`），通过 workspace 依赖 `kern-ui`。目录布局参考 Element Plus。

| 路径 | 说明 |
|---|---|
| `zh-CN/component/*.mdx`、`en/component/*.mdx` | 34 个组件的双语文档 |
| `zh-CN/guide/*.mdx`、`en/guide/*.mdx` | 11 篇双语指南（设计原则、tokens、快速开始等） |
| `examples/<slug>/*.demo.tsx` | 68 个可运行 demo |
| `src/guide/` | 文档站 loader、MDX 渲染组件、demo 索引、测试 |
| `src/pages/` | 65 个样例页与首页 |
| `src/components/` | `DocsShell`、`AppShell` 壳层 |
| `src/routes/` | 样例页路由表 |
| `src/guide/__tests__/` | 文档完整性、双语 parity、demo 冒烟、覆盖度测试 |
| `e2e/` | Playwright axe 与视觉基线 |
| `scripts/` | demo 索引、`check:kern` 门禁、截图脚本 |
| `todo/` | 设计与待办文档（历史记录） |

```bash
npm run dev -w docs
npm run test -w docs
npm run build -w docs
npm run test:e2e -w docs -- a11y
```

组件源码见 `../packages/kern-ui/`。
