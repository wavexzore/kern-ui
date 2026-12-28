# Kern UI 组件库

Kern UI 是一个独立的 UI 组件工程，采用 npm workspaces 分为「代码」和「文档/样例」两部分，目录布局参考 Element Plus：

| 目录 | 角色 | 内容 |
|---|---|---|
| `packages/kern-ui/` | **代码** | 可复用组件库（包名 `kern-ui`）：组件、tokens、API 契约、registry、单元/行为测试 |
| `docs/` | **文档与样例** | 文档站（`docs/` workspace，包名 `kern-ui-docs`）：`docs/zh-CN`、`docs/en` 双语文档，`docs/examples` 可运行 demo，65 个样例页、e2e 基线、截图脚本 |
| `docs/todo/kern-ui-组件库与组件指南/` | 设计文档 | 方案、契约与验证记录（历史文档中的 `src/kern` / `src/guide` 为拆分前路径） |

组件库供 `AIProxyV3/web2` 等控制台迁移使用。Figma 侧的库文件与对账规则见 `docs/figma-library.md`。

仓库：https://github.com/wavexzore/kern-ui （公开）。CI 在 push 与 PR 上跑全部门禁。

## Tokens 单一真相

`tokens/core.json` 是唯一可改点，CI 门禁 `tokens:check` 保证生成物与源同步：

| 生成物 | 用途 |
|---|---|
| `packages/kern-ui/src/styles/tokens.css` | `var(--*)` 消费 |
| `packages/kern-ui/src/styles/tokens.ts` | 需要真值的脚本与图表 |
| `build/figma/variables.json` | 导入 Figma Variables（collection 分组，含 hex 与 rgba） |

生成物可提交但不可手改；漂移会被 `npm test` 前置拦下。

## 与 `AIProxyV3` 的关系

- `packages/kern-ui` 只负责组件与 API 契约，不接后端、不依赖文档样例工程。
- 业务控制台仍由 `AIProxyV3/web2` 承载；迁移时通过 `kern-ui` 包导入组件。
- `web2` 的 classic `/guide/components*` 已 redirect 到旧指南 `/guide`。

## 命名

- 包名 `kern-ui`，CSS 前缀 `kern-`，Provider 为 `KernProvider`。
- 组件按角色精确命名（`Trigger`、`TextField`、`ComboBox`、`Modal`、`RecordTable` 等）。
- 旧组件 slug 保留前端 redirect，例如 `/guide/components/button` → `/guide/components/trigger`。

## 命令

在仓库根目录执行（统一代理到对应 workspace）：

```bash
npm install
npm run dev          # http://localhost:5173
npm run lint
npm run tokens:build # 由 tokens/core.json 重建 css / ts / figma 清单
npm run tokens:check # 校验生成物同步与裸色值（npm test 已前置）
npm run test         # 依次运行 kern-ui 与 docs 的 vitest
npm run typecheck
npm run gen:demos    # 重新生成 demo 索引
npm run check:kern   # 扫描样例页面裸控件与 hex（npm test 已前置，check:ui 为兼容别名）
node scripts/dump-contracts.mjs > /tmp/contracts.txt  # 新增组件时抽取选择器与 token，辅助编写契约
npm run test:e2e -- a11y
npm run test:e2e -- visual
npm run build
```

也可以只跑某一个 workspace：

```bash
npm run test -w packages/kern-ui
npm run test -w docs
npm run build -w docs
```

首次跑视觉测试前先安装浏览器：`npx playwright install chromium`。

## CI 与本地门禁

- `.github/workflows/ci.yml`：`push`/`pull_request` 跑 lint、typecheck、tokens:check、check:kern、单元与行为测试、文档站构建。无障碍跑在 linux，视觉基线跑在 macOS（基线文件按 `darwin` 命名，跨平台会误报）。
- 视觉 job 为**非阻塞**观察项：基线按本机字体度量生成，运行器字体会让 390 档重排。本地 `npm run test:e2e -- visual` 才是权威，CI 只负责发现变化。
- 本地等价一键：`npm run ci`。
- 推前钩子：`npm run hooks:install` 启用 `scripts/git-hooks/pre-push`，推送前跑 tokens:check / check:kern / lint / typecheck；e2e 只由 CI 跑。
- 仓库当前无 remote，workflow 在首次推送到 GitHub 后生效。

## 发布

- 包名 `@wavexzore/kern-ui`，默认 `publishConfig` 指向 GitHub Packages。
- 版本号：`npm version minor -w @wavexzore/kern-ui`（按语义化，勿手改），随后 `npm run changelog` 生成变更段。
- 预检：`npm run verify:pack -w @wavexzore/kern-ui`，检查 tarball 只含 `dist/`、体积合理。
- 发布：GitHub Packages 按 `.npmrc.example` 配 token 后 `npm publish -w @wavexzore/kern-ui`；本地 Verdaccio 用 `npm publish -w @wavexzore/kern-ui --registry http://127.0.0.1:4873`。
- 顺序：先发 npm，再 publish Figma 库（Figma 永远滞后一版）。
- `prepublishOnly` 会强制重建，`dist/` 不入 git。

## Docker 部署与升级

部署文件：`Dockerfile`、`docker/nginx.conf`、`.dockerignore`、`docker-compose.yml`、`scripts/docker-deploy.sh`。镜像内由 Nginx 托管 `docs/dist` 静态站点，支持 React Router SPA 回退与 `/healthz` 健康检查。

```bash
# 一键部署（默认端口 8080）
./scripts/docker-deploy.sh deploy

# 指定端口
HOST_PORT=80 ./scripts/docker-deploy.sh deploy

# 一键升级（构建新版本并切换容器，失败自动回滚到 :previous）
./scripts/docker-upgrade.sh
# 等价于
./scripts/docker-deploy.sh upgrade

# 回滚到上一版本
./scripts/docker-deploy.sh rollback

# 查看状态 / 日志 / 停止并删除容器
./scripts/docker-deploy.sh status
./scripts/docker-deploy.sh logs
./scripts/docker-deploy.sh down
```

常用环境变量：`HOST_PORT`（默认 `8080`）、`CONTAINER_NAME`（默认 `kern-ui`）、`IMAGE_REPO`（默认 `kern-ui`）、`IMAGE_TAG`（默认 `<时间>-<git short sha>`）、`HEALTH_TIMEOUT`（默认 `60` 秒）、`DOCKER_BUILD_FLAGS`（如 `--pull`）。升级成功后镜像标签为 `kern-ui:<IMAGE_TAG>` 与 `kern-ui:latest`，旧版本保留为 `kern-ui:previous`。

也可直接用 Compose 手动部署：

```bash
docker compose up -d --build
```

## 结构

| 路径 | 用途 |
|---|---|
| `packages/kern-ui/src/styles/tokens.css` | 唯一 token 源 |
| `packages/kern-ui/src/components` | 唯一组件实现层；页面禁止重写控件 |
| `packages/kern-ui/src/api/*.api.ts` | 手写 API 契约，供文档与契约测试 |
| `packages/kern-ui/src/registry.ts` | 组件元数据与文档索引 |
| `packages/kern-ui/src/__tests__` | 组件行为测试、API 契约测试、registry 测试 |
| `docs/zh-CN/component/*.mdx` | 34 个组件中文文档 |
| `docs/zh-CN/guide/*.mdx` | 11 篇中文指南（设计原则、tokens、快速开始等） |
| `docs/en/component/*.mdx`、`docs/en/guide/*.mdx` | 英文文档（与中文 parity） |
| `docs/examples/<slug>/*.demo.tsx` | 68 个可运行 demo（组件文档引用） |
| `docs/src/guide/loader.ts` | MDX 文档 loader（按语言加载 `docs/zh-CN`、`docs/en`） |
| `docs/src/pages` | 65 个样例页（list/detail/settings/analytics/form）+ 组件库首页 |
| `docs/src/components/DocsShell.tsx` | 文档站壳层：顶部导航、分类侧栏、移动端抽屉 |
| `docs/src/guide/__tests__` | 文档完整性、双语 parity、demo 冒烟、覆盖度测试 |
| `docs/e2e` | axe 与三档视觉/溢出基线 |
| `docs/scripts` | demo 索引生成、`check:kern` 门禁 |

## 边界

- `packages/kern-ui` 不得 import router/store/query/i18n/api，也不得依赖 `docs/`；文案通过 `KernProvider` labels 注入。
- 样例页面只从 `kern-ui` 包入口组合组件，禁止深导入 `components/`，不得出现裸 `button/table/input/select/dialog`、`window.confirm` 或 hex。
- 新组件先提 RFC（`docs/todo/.../12-新组件RFC模板.md`），再改 `07` API，最后实现。
- 文档与组件同 PR；zh/en 必须 parity；每个组件 ≥2 demo、≥1 测试、三档基线。

## 已知限制

- 65 个业务页为同构样例 fixtures，真实业务数据/权限接线未在本功能内完成。
- 无暗色；通用 `Drawer` 属 P2。
- MDX 与视觉基线依赖本地构建链。
