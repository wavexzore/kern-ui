# Kern UI 组件库与组件指南

> **模板定位：** LLM 持续实施控制台
> **功能 ID：** `kern-ui-kit-and-component-guide`
> **对应需求：** R-001 ~ R-014
> **仓库：** `~/Code/UI`（独立 UI 工程；原 `AIProxyV3/web2` 为迁移目标）
> **优先级：** `P1`（独立工程）
> **负责人：** LLM Agent（Q-001~Q-009 已批准；R5 通过）
> **最新代码校准日期：** `2026-12-03`

---

## 0. LLM-STATE（每轮实施前必须读取）

```yaml
schema_version: "1.0"
feature_id: "kern-ui-kit-and-component-guide"
feature_name: "Kern UI 组件库与组件指南"
status: "done"
current_task: "maintenance"
last_completed_task: "T-029"
next_action: "维护期：新组件走 registry draft + 双评审；真实业务页逐步替换样例 fixtures"
verification_status: "pass"
research_status: "pass"
call_chain_status: "pass"
code_calibration_status: "pass"
last_verification_command: "npm run lint && npm run test && npm run gen:demos -- --check && npm run check:kern && npm run test:e2e && npm run build；web2 routes test"
last_updated: "2026-12-03T09:25:00+08:00"
resume_from:
  - "README.md#0-LLM-STATE每轮实施前必须读取"
  - "01-实施计划.md#5-LLM任务队列"
  - "02-实施状态与验证.md#3-执行日志"
allowed_scope:
  - "src/kern/**"
  - "src/guide/**"
  - "src/styles/**"
  - "public/assets/fonts/**"
  - "src/routes/**"
  - "src/components/**"
  - "src/navigation/**"
  - "src/features/**"
  - "src/pages/**"
  - "scripts/**"
  - "e2e/**"
  - "{package.json,vite.config.ts,eslint.config.js,tsconfig*}"
  - "../AI/AIProxyV3/web2/src/routes/index.tsx（仅 redirect；跨仓库）"
  - "docs/todo/kern-ui-组件库与组件指南/**"
  - "docs/todo/平台租户权限面收敛与新控制台/07-新UI设计规范.md（仅 Q-001 token 一句与 §2.3 弹窗标题冲突）"
forbidden_scope:
  - "../AI/AIProxyV3/web2/src/components/**"
  - "../AI/AIProxyV3/web2/src/pages/guide/**"
  - "api/**"
  - "internal/**"
  - "migrations/**"
  - "manifest/config/**"
  - "prototype/**"
stop_condition: "Q 已批；全部 required=true 任务 done，AC-001~AC-010 通过，VERDICT: PASS"
blocker_policy: "记录 B-###、证据、已尝试方案与恢复动作；规范冲突先问 Q 不静默实现"
```

---

## 1. 一句话结论

> 已在本项目内建唯一组件层 `src/kern` 与 registry 驱动的 MDX 指南：34 个 P0 组件全部带 API 元数据、双语 demo、行为测试、a11y 契约与三档视觉基线；46 页文档与 66 个样例页均只组合 `@/kern`。lint/test/check:kern/axe/visual/build 与 classic redirect 全绿，状态 `done`。

---

## 2. 功能目标与非目标

### 2.1 目标

| R-ID | 目标 | 验收方式 | 状态 |
|---|---|---|---|
| R-001 | 单一 token 源，页面零 hex | `check:kern` + `rg` | pass：check:kern + 层序校准 |
| R-002 | 34 个 P0 组件单一实现 | registry + 门禁 | pass：34 组件单实现 |
| R-003 | 总览 + 34 组件页 + 11 指南 | 路由遍历 | pass：46 页路由 |
| R-004 | 每页有 demo/源码/API/a11y | `coverage.test.ts` | pass：coverage + demo |
| R-005 | zh/en 完整 | parity 测试 | pass：parity |
| R-006 | WCAG 2.2 AA | axe 0 serious/critical | pass：101 axe |
| R-007 | 三档无横向溢出 | Playwright 断言 | pass：168 visual/overflow |
| R-008 | 重复实现可拦截 | `check:kern` 0 error | pass：check:kern 0 error |
| R-009 | 文档覆盖可拦截 | `coverage.test.ts` | pass：coverage 拦截 |
| R-010 | 零表零配置 | `git diff` | pass：0 表 0 配置 |
| R-011 | classic 不 404 | 路由测试 | pass：redirect 测试 |
| R-012 | 资源仍在 `dist/assets`；白名单加 ISC | 构建产物 + 评审 | pass：dist/assets 保留；ISC 依赖 |
| R-013 | 组件测试与基线 | 34×单测+3 档 | pass：34 单测 + 3 档基线 |
| R-014 | 新增/废弃有流程 | 模板与评审 | pass：registry 流程 |

### 2.2 非目标

| 项 | 原因 | 后续 |
|---|---|---|
| 暗色模式 | 现有 ThemeProvider 已移除 | NEXT-001 |
| npm 发布 | 单消费者 | NEXT-004 |
| Storybook | 真实布局验收更优先 | NEXT-002 |
| 在线 Playground | 成本高 | NEXT-003 |
| web2 组件反哺 | 两套 UI 独立 | NEXT-004 |
| 后端/表/配置 | 纯前端 | 无 |

---

## 3. 当前链路与目标链路

### 3.1 证据摘要

| 项 | 状态 | 证据 | 结论 |
|---|---|---|---|
| 官方文档 | pass | `01 §2.4.1` | Element/AntD/Radix/APG/WCAG |
| GitHub 实现 | pass | `01 §2.4.2` | 采用 demo 同源与 registry |
| 论文 | pass | `01 §2.4.3` | 文档/治理/a11y 有据 |
| subagent/GitNexus | pass | `05 §1-§3` | index current；Cv2 impact UNKNOWN |
| 代码校准 | pass | 基线 e04b8f09 | 逐行复核 |

### 3.2 当前/目标

```text
当前：页面 -> cv2.tsx（含 router/i18n）-> prototype.css
      页面绕过组件手写 cv2-table / 自绘 dialog
      文档 -> .guide.md -> DocsHtml(innerHTML)（无活 demo）

目标：页面 -> src/kern 组件 -> tokens.css/kern.css
      文档 -> registry -> MDX -> Demo -> 同一组件
      门禁 -> coverage/axe/visual/check-ui
```

关键约束：

1. 不 import `web2`。
2. 组件不 import router/store/query/i18n/api。
3. 缺 docs/api/demo/test 不允许合并。
4. 新表/新配置先问人。

---

## 4. 当前实施状态总览

| T-ID | 任务 | Status | DependsOn | Evidence | Next |
|---|---|---|---|---|---|
| T-001 | UI 骨架/token | done | EXT-001 | 本项目最小脚手架 | 偏差见 `02 §7` |
| T-002 | 文档基建 | done | T-001 | registry/MDX/loader | — |
| T-003 | 导航/总览/壳 | done | T-002 | AppShell + 46 路由 | 移动端菜单已补 |
| T-004~T-016 | 27 核心组件 | done | T-002,T-018 | `src/kern/components/**` | 34 单测 |
| T-017 | 指南正文 | done | T-003 | 11×2 篇 | — |
| T-018~T-024 | 生成/门禁/试点/redirect | done | 见依赖图 | `scripts/**`、`legacyGuide.test.ts` | — |
| T-027,T-028 | 7 页面级组件 | done | 见计划 | 图表/QR/facts/IP | — |
| T-029 | 66 页接入核对 | done | T-023,T-027,T-028,EXT-004 | check:kern 0 error | 样例页 |
| T-025 | 全量验证 | done | T-001~T-024,T-027~T-029 | `02 §4` | PASS |
| T-026 | 交接 | done | T-025 | `03` | — |

状态只允许：`todo`、`in_progress`、`blocked`、`done`、`skipped`。

---

## 5. 交付物清单

| 类型 | 路径/对象 | 变更 | 状态 |
|---|---|---|---|
| Code | `src/kern/**` | 新增 34 组件 + patterns | done |
| Test | 34 单测 + 38 行为/契约/覆盖测试 | 新增 | done |
| E2E | `e2e/{a11y,visual}.spec.ts` | 新增 | done |
| Docs | `src/guide/**` | 46 页 + 68 demo | done |
| Script | `scripts/{gen-demo-index,check-kern-usage}.mjs` | 新增 | done |
| Config | `package.json` | 依赖 + 脚本 | done |
| Code | `web2/src/routes/index.tsx` | +1 redirect | done |
| Docs | 本目录 13 文件 | 方案/状态/交接/RFC | done |

---

## 6. 数据模型 / 配置 / 接口

### 6.1 数据模型

无数据库表。前端注册表：

```ts
type ComponentEntry = {
  slug: string
  name: { zh: string; en: string }
  kind: 'component' | 'pattern'
  file: string
  category: 'action' | 'form' | 'layout' | 'data' | 'feedback' | 'overlay' | 'navigation'
  interactive: boolean
  status: 'draft' | 'stable' | 'deprecated'
  since: string
  demos: string[]
  api: ComponentApi
  a11y: { role: string; keyboard: string[]; labels: string[] }
}
```

### 6.2 配置项

| 项 | 数量 | 说明 |
|---|---:|---|
| DB 表 | 0 | 无迁移 |
| runtime config | 0 | 无 `manifest/config` |
| feature flag | 0 | 路由常开 |

### 6.3 API

| 接口 | 变更 | 兼容 |
|---|---|---|
| `GET /guide/components` | 新增前端路由 | 兼容 |
| `GET /guide/components/:slug` | 新增 | 兼容 |
| classic `/guide/components*` | redirect `/guide`（现有链路再至 start） | 兼容 |

---

## 7. 验收标准

| AC-ID | 验收 | 任务 | 命令 | 状态 |
|---|---|---|---|---|
| AC-001 | 页面零 hex | T-021 | `npm run check:kern` | pass |
| AC-002 | 34 组件 stable | T-004~T-016,T-027,T-028 | registry 测试 | pass |
| AC-003 | 46 页可达 | T-003/T-017 | 路由遍历 | pass |
| AC-004 | demo/API/a11y 齐全 | T-021 | `coverage.test.ts` | pass |
| AC-005 | 双语齐全 | T-022 | parity | pass |
| AC-006 | axe 0 | T-019 | `test:e2e -- a11y` | pass |
| AC-007 | 三档无溢出 | T-020 | Playwright | pass |
| AC-008 | 裸控件 0 | T-029 | `check:kern` | pass |
| AC-009 | 零表零配置 | T-025 | `git diff -- migrations manifest internal api` 为空 | pass |
| AC-010 | classic redirect | T-024 | 路由测试 | pass |

---

## 8. 验证入口

```bash
cd ~/Code/UI
npm run lint
npm run test -- src/kern
npm run gen:demos -- --check
npm run check:kern
npm run test:e2e -- a11y
npm run test:e2e -- visual
npm run build
cd ../AI/AIProxyV3/web2 && npm run test -- routes
```

| CMD-ID | Command | 何时 | 预期 | 结果 |
|---|---|---|---|
| CMD-001 | `npm run lint` | 每任务 | PASS | pass |
| CMD-002 | `npm run test -- src/kern/<name>` | 组件任务 | PASS | pass |
| CMD-003 | `npm run test:e2e -- a11y` | T-019 | 0 violation | pass |
| CMD-004 | `npm run test:e2e -- visual` | T-020 | diff ≤0.1% | pass |
| CMD-005 | `npm run gen:demos -- --check` | T-018 起 | 索引一致 | pass |
| CMD-006 | `npm run check:kern` | T-021 起 | 0 error | pass |
| CMD-007 | `npm run build` | 每任务 | PASS | pass |
| CMD-999 | 上述全量 | T-025 | PASS | pass |

---

## 9. 风险与回滚

| RK-ID | 风险 | 影响 | 缓解 | 回滚 |
|---|---|---|---|---|
| RK-001 | 组件建而不用 | 高 | 真实页试点 + 门禁 | 删未用 |
| RK-002 | 表格排序/选择 bug | 高 | 稳定排序 + 三态 | 只读 |
| RK-003 | Modal 焦点回归 | 高 | Radix + 专项 | 回退 |
| RK-004 | MDX 构建慢 | 中 | 懒加载 + ≤8 demo | 改 TSX |
| RK-005 | 双语缺失 | 中 | parity | 回退 |
| RK-006 | 规范冲突 | 中 | Q-001/Q-003 | 改变体 |

---

## 10. 文档索引

| 文档 | 用途 |
|---|---|
| [`00-使用说明.md`](00-使用说明.md) | 执行协议 |
| [`01-实施计划.md`](01-实施计划.md) | 任务/依赖/命令 |
| [`02-实施状态与验证.md`](02-实施状态与验证.md) | 证据/VERDICT |
| [`03-复盘与交接.md`](03-复盘与交接.md) | 决策/回滚/交接 |
| [`04-设计方案.md`](04-设计方案.md) | 设计与算法 |
| [`05-现状调用链与拓扑.md`](05-现状调用链与拓扑.md) | 现状证据 |
| [`06-组件清单与依赖矩阵.md`](06-组件清单与依赖矩阵.md) | 范围/单一实现 |
| [`07-组件API规范.md`](07-组件API规范.md) | 逐组件契约 |
| [`08-多轮评审记录.md`](08-多轮评审记录.md) | 评审与修订 |
| [`09-待确认问题.md`](09-待确认问题.md) | Q/批准结论 |
| [`10-设计摘要与前后拓扑.md`](10-设计摘要与前后拓扑.md) | 一页摘要 |
| [`12-新组件RFC模板.md`](12-新组件RFC模板.md) | 新组件流程 |

---

## 11. 变更日志

| 时间 | 变更 | 作者 | 证据 |
|---|---|---|---|
| 2026-12-02T10:00+08:00 | 创建实施控制台 | LLM Agent | master@e04b8f09 |
| 2026-12-03T00:45+08:00 | 34 组件/46 文档/66 页/门禁全部落地并验证 | LLM Agent | `02 §4` |
