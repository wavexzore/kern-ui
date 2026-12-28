<div align="center">

# Kern UI

**面向控制台的高密度 React 组件库。**
瑞士网格、单层 1px 描边、零圆角、无阴影；色值全部来自 design tokens。

[![CI](https://github.com/wavexzore/kern-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/wavexzore/kern-ui/actions/workflows/ci.yml) [![npm](https://img.shields.io/badge/npm-1.2.1-000000?logo=npm&logoColor=white)](https://github.com/wavexzore/kern-ui/pkgs/npm/kern-ui) [![components](https://img.shields.io/badge/components-34-000000)](docs/zh-CN/component) [![a11y](https://img.shields.io/badge/a11y-axe%20blocking-000000)](docs/e2e/a11y.spec.ts)

[快速开始](#快速开始) · [组件一览](#组件一览) · [设计原则](#设计原则) · [命令](#命令)

</div>

![模型广场：由 Kern UI 组装的列表页](docs/assets/readme-console.png)

<sub>上面这页全由库内组件拼成：指标、筛选、表格、批量操作与分页。</sub>

## 为什么

- **契约先行**：每个组件的状态、允许的 token、禁止项都写在 `src/api/*.api.ts` 里，变体名逐字等于契约 state id，覆盖率由测试锁死。
- **一套库，多个控制台**：列表、详情、设置三类页面模板直接复用原语，产品只填内容，不重画控件。
- **无障碍是门禁不是口号**：axe 覆盖默认态与禁用/加载/错误/只读等边界态，serious/critical 为 0 才能合并。
- **风格可换但结构不变**：组件只消费 CSS 变量，改 tokens 就能换肤；多品牌走变量 mode，不复制组件。

## 快速开始

包发在 GitHub Packages，先让 npm 指向该仓库并带上 `read:packages` 令牌：

```ini
# .npmrc
@wavexzore:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NPM_TOKEN}
```

```bash
npm i @wavexzore/kern-ui
```

```tsx
import { KernProvider, PageHeader, RecordTable, Trigger } from '@wavexzore/kern-ui'
import '@wavexzore/kern-ui/kern.css'
import '@wavexzore/kern-ui/styles/tokens.css'

export function Policies() {
  return (
    <KernProvider>
      <PageHeader
        kicker="RATE LIMIT"
        title="限流策略"
        description="按租户维度配置窗口与阈值"
        actions={<Trigger variant="primary">新建策略</Trigger>}
      />
      {/* columns / rows 见 RecordTable 文档 */}
      <RecordTable columns={columns} rows={rows} />
    </KernProvider>
  )
}
```

组件受控、无内建取数；文案通过 `KernProvider` 的 labels 注入，接入 i18n 不靠改组件。

## 组件一览

34 个组件按角色分组，每个都有双语文档、可运行 demo、API 契约与可访问性验收。

| 分类 | 组件 |
|---|---|
| 操作 | [触发按钮](docs/zh-CN/component/trigger.mdx) |
| 表单 | [表单字段](docs/zh-CN/component/form-field.mdx) · [文本字段](docs/zh-CN/component/text-field.mdx) · [多行文本](docs/zh-CN/component/text-area.mdx) · [组合框](docs/zh-CN/component/combo-box.mdx) · [多选组合框](docs/zh-CN/component/multi-combo-box.mdx) · [异步组合框](docs/zh-CN/component/async-combo-box.mdx) · [复选框](docs/zh-CN/component/check-box.mdx) · [单选组](docs/zh-CN/component/radio-group.mdx) · [开关](docs/zh-CN/component/toggle-switch.mdx) · [日期字段](docs/zh-CN/component/date-field.mdx) · [文件拖放区](docs/zh-CN/component/file-drop-zone.mdx) · [IP 列表编辑](docs/zh-CN/component/ip-list-editor.mdx) |
| 布局 | [页头](docs/zh-CN/component/page-header.mdx) · [工具栏](docs/zh-CN/component/toolbar.mdx) · [面板](docs/zh-CN/component/panel.mdx) · [指标](docs/zh-CN/component/metric.mdx) · [保存条](docs/zh-CN/component/save-bar.mdx) |
| 数据 | [记录表格](docs/zh-CN/component/record-table.mdx) · [分页](docs/zh-CN/component/pagination.mdx) · [批量操作条](docs/zh-CN/component/bulk-action-bar.mdx) · [行操作菜单](docs/zh-CN/component/row-action-menu.mdx) · [状态标签](docs/zh-CN/component/status-tag.mdx) · [图表框](docs/zh-CN/component/chart-frame.mdx) · [事实列表](docs/zh-CN/component/description-list.mdx) · [代码块](docs/zh-CN/component/code-block.mdx) |
| 反馈 | [空态](docs/zh-CN/component/empty-state.mdx) · [骨架](docs/zh-CN/component/skeleton.mdx) · [内联提示](docs/zh-CN/component/inline-alert.mdx) · [轻提示](docs/zh-CN/component/toast.mdx) · [二维码面板](docs/zh-CN/component/qr-code-panel.mdx) |
| 浮层 | [模态框](docs/zh-CN/component/modal.mdx) |
| 导航 | [标签集](docs/zh-CN/component/tab-set.mdx) · [命令面板](docs/zh-CN/component/command-palette.mdx) |

![组件总览](docs/assets/readme-gallery.png)

## 设计原则

- **唯一 token 源**：`tokens/core.json` 是唯一可改点，CSS 变量、TS 常量、Figma Variables 三份产物由脚本生成，手改会漂移并被门禁拦下。
- **唯一实现层**：页面只从包入口组合组件，禁止深导入、禁止裸 `button/table/dialog`、禁止 hex。
- **单色 + 一个信号色**：黑、灰、白构成层级，信号红只用于破坏性操作与阈值；不叠渐变、圆角、阴影。
- **状态即契约**：`default / hover / focus-visible / disabled / loading / invalid` 等状态与选择器一一对应，代码、文档、Figma 三处同名。
- **焦点环不缩水**：2px 焦点环 + 2px offset，窄行内改用 `INSIDE`，避免被裁。
- **命名固定**：包名 `@wavexzore/kern-ui`、CSS 前缀 `kern-`、Provider 为 `KernProvider`；组件按角色命名（`Trigger`、`TextField`、`RecordTable`），旧 slug 保留 redirect。

完整规范见 [设计原则](docs/zh-CN/guide/design-principles.mdx)、[设计变量](docs/zh-CN/guide/tokens.mdx)、[可访问性](docs/zh-CN/guide/accessibility.mdx)。

## 文档与样例

```bash
npm install
npm run dev          # 文档站 http://localhost:5173，含 65 个样例页
```

文档站用 Docker 部署时由 Nginx 托管静态产物，带 SPA 回退与 `/healthz`：

```bash
./scripts/docker-deploy.sh deploy     # 默认 8080
./scripts/docker-deploy.sh upgrade    # 失败自动回滚到 :previous
./scripts/docker-deploy.sh rollback
```

## 目录

| 路径 | 用途 |
|---|---|
| `packages/kern-ui/` | 组件库本体：组件、tokens 产物、API 契约、registry、测试 |
| `packages/kern-ui/src/api/*.api.ts` | 手写 API 契约，驱动文档与契约测试 |
| `tokens/core.json` | design tokens 唯一真相源 |
| `docs/zh-CN/`、`docs/en/` | 双语组件文档与指南（必须 parity） |
| `docs/examples/<slug>/` | 可运行 demo，文档引用、e2e 复用 |
| `docs/src/pages/` | 65 个样例页（列表 / 详情 / 设置 / 分析 / 表单） |
| `docs/e2e/` | axe 无障碍与三档视觉基线 |
| `docs/figma-library.md` | Figma 库地址、版本记录与对账规则 |

## 命令

```bash
npm run dev              # 文档站
npm run lint             # ESLint
npm run typecheck        # tsc
npm run test             # vitest：kern-ui 与 docs
npm run tokens:build     # 由 core.json 重建 css / ts / figma 清单
npm run tokens:check     # 校验生成物同步与裸色值
npm run check:kern       # 扫描样例页裸控件与 hex
npm run ci               # 本地跑齐全部门禁
npm run test:e2e -- a11y
npm run test:e2e -- visual
npm run build
```

只跑单个 workspace 加 `-w`，例如 `npm run test -w packages/kern-ui`。首次跑视觉测试先 `npx playwright install chromium`。

## 门禁与发布

- `ci.yml` 在 push/PR 上跑 lint、typecheck、tokens、check:kern、单测与文档构建，并在 linux 跑 axe；两项阻塞全绿才能合并。
- 视觉基线拆在 `visual.yml`（手动 + 每周一），按本机字体度量生成，本地 `test:e2e -- visual` 才是权威。
- `npm run hooks:install` 装推前钩子，推送前跑 tokens/check/lint/typecheck。
- 发布顺序：先 `npm publish`（GitHub Packages），再 publish Figma 库，**Figma 永远滞后代码一版**；`prepublishOnly` 强制重建，`dist/` 不入 git。

```bash
npm version minor -w @wavexzore/kern-ui
npm run changelog
npm run verify:pack -w @wavexzore/kern-ui
npm publish -w @wavexzore/kern-ui
```

## 已知限制

- 65 个样例页是同构 fixtures，真实业务与权限接线在 `AIProxyV3/web2`，不在本仓库。
- 暂无暗色模式；通用 `Drawer` 属 P2。
- 视觉基线依赖本机字体度量，CI 只做观察项。

## 许可

仓库尚未声明 LICENSE；当前按内部产品线使用，开源许可证待定。

<div align="center"><sub>Kern UI · 契约、tokens 与视觉基线都在仓库里，Figma 只是视图</sub></div>
