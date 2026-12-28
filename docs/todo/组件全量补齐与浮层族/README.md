# 组件全量补齐与浮层族 — 执行控制台

> 目标：先把浮层四件（Tooltip / Popover / Dropdown / Popconfirm）按统一内核落地，再按 P1–P3 补齐本期 21 项缺口；「对齐 Element Plus 82 项」是方向不是本期承诺，且保留控制台专用件的主导权。
> 设计真相：`04-设计方案.md`。调研与队列：`01-实施计划.md`。验证：`02-实施状态与验证.md`。

```yaml
LLM-STATE:
  feature: 组件全量补齐与浮层族
  status: partial            # 方案已定稿；Q-000..Q-004 已全部批准；实现未开始
  phase: 待实施
  current_task: null
  next_action: 从 T-001 开始（T-001b、T-001c 紧随）；Q-001 按 A1+A2 执行
  baseline_commit: cf5f01e
  index_commit: cf5f01e      # GitNexus 索引与代码同提交
  updated_at: 2026-12-29T09:30Z
```

## 范围

**allowed_scope**

- `packages/kern-ui/src/lib/overlay/**`、`packages/kern-ui/src/components/{tooltip,popover,dropdown,popconfirm}.tsx`
- 现有 6 处浮层实现的收敛：`modal.tsx`、`combo-box.tsx`、`multi-combo-box.tsx`、`date-field.tsx`、`async-combo-box.tsx`、`row-action-menu.tsx`
- `tokens/core.json` 的 `--z-overlay-root` 与 `--z-toast`、`scripts/lib/tokens.mjs` 的 `z` 分组、`overlay-root.ts`、`kern.css` 的浮层 z 与两条退出动画、`hosts.tsx` 的 Toast 挂载
- `contracts.ts`、`registry.ts`、`index.ts`、`api/*.api.ts`、`trigger.tsx`、`lib/confirm.ts`、`lib/confirm-core.ts`
- `__tests__/registry.test.ts`、`coverage.test.ts`、`pages.test.ts`、`docs/scripts/counts.ts`、`docs/scripts/check-kern-usage.mjs`、`scripts/tokens-check.mjs`、`a11y.spec.ts`、`visual.spec.ts`、`overlay.visual.spec.ts`、`overlay.behavior.spec.ts`
- 四组件的双语 MDX、demo、demo 测试、行为测试
- `docs/todo/kern-ui-组件库与组件指南/07-组件API规范.md`（四个 overlay 小节）

> 参考只读：`docs/src/pages/**`、`docs/index.html`、`provider.tsx`、`App.tsx`（本期不改；若需 SSR 再动）。

**forbidden_scope**

- 不动 `docs/src/pages/**` 样例页结构（只跑基线）
- 不引 Tailwind 类进组件、不新增全局 CSS 变量命名风格
- 不改 `KernProvider` 既有 labels 语义（只加字段）
- 不把 Radix 类型泄进公开 d.ts

## 现状已知缺陷（本期顺带修）

| ID | 缺陷 | 证据 |
|---|---|---|
| B-001 | Popover 在 Modal 内会被遮罩盖住（潜在，样例尚未覆盖） | `kern.css:51` 80 < `:179` 100 |
| B-002 | 菜单里的 Popover/确认框会被菜单盖住（潜在） | `kern.css:51` 80 < `:154` 90 |
| B-003 | 模态开启时 Toast 不可点（宿主在 `#root`，被 inert） | `hosts.tsx:28-38`、`use-inert-root.ts:6-21` |
| B-004 | `async-combo-box` 的 Popover.Content 有 `role=dialog` 但无可访问名 | `async-combo-box.tsx:61` |
| B-005 | `row-action-menu` 未设 `modal={false}`，行菜单每次都锁滚动 | `row-action-menu.tsx:24-27` |
| B-006 | `Trigger` 在 `asChild` 时丢 `disabled`/`type` | `trigger.tsx:29-36` |

## 验收

见 `01 §4 验证矩阵`：R-001..R-007 全绿，关闭态与**打开态**三档视觉零 diff，打开态 axe 0 serious。

## 风险 Top3

| ID | 风险 | 缓解 |
|---|---|---|
| RK-001 | 收敛旧实现回归 | 开态基线 + `KERN_OVERLAY_KERNEL` 两拍切换；回滚按整个子提交 |
| RK-002 | `inert` 语义波及 57 条流程 | 全局函数不动；`inert` 降为 tier 能力位（hint/popover 否，menu/select/modal 是），逐文件记 before/after |
| RK-003 | 新依赖被否 | Tooltip 有「不新增依赖」备选 B |

## 已确认（2026-12-29，全部采纳推荐项）

| 问题 | 决议 | 落地位置 |
|---|---|---|
| Q-000 是否落四个组件 | **A 落四件套** | T-008..T-011 |
| Q-001 是否加 tooltip 依赖 | **A1 + A2**：tooltip 1.4.0 + 根 overrides 钉 `dismissable-layer@1.2.1`/`focus-scope@1.3.1`；同时加 `react-direction` | T-008、T-003、根 `package.json` |
| Q-002 层级模型 | **A overlay root + 深度 z** | T-001 / T-001b |
| Q-003 计数写法 | **A `counts.ts` 单常量** | T-013 |
| Q-004 inert 收紧 | **A tier 能力位（hint/popover 不锁）** | §11.3、T-012 |

以下保留当时的选项原文，便于回溯。

## 待确认（已答，保留备查）

### Q-000 本期是否就落这四个公开组件

- A（推荐）：落 Tooltip / Popover / Dropdown / Popconfirm 四个导出面，registry 增 4 项。控制台的高频确认、行菜单、字段解释都等这套。
- B：只落内核 + Popover，其余三项下期。范围减半，但 Dropdown/Popconfirm 的验收要顺延。
- C：都不落，只做层级修复。最小改动，但「组件面补齐」没有起点。

### Q-001 是否新增 `@radix-ui/react-tooltip`（以及 `react-direction`）

现状核对（`node_modules` 实查 + `npm view`）：tooltip@1.4.0 的 14 个依赖里，**12 个与本地完全一致**（含 `popper@1.4.0`、`presence@1.1.11`、`primitive@2.2.0`、`slot@1.5.0`、`portal@1.2.0`、`visually-hidden@1.2.13` 等）；只有 `dismissable-layer@1.2.0`（本地 1.2.1）与 `focus-scope@1.3.0`（本地 1.3.1）差一个 patch。Radix 的层栈是**模块级**的，装入版本不匹配的 tooltip 会出现两份 `dismissable-layer` → 层栈分裂、嵌套层互相不认。

- **A1（推荐）**：装 `@radix-ui/react-tooltip@1.4.0`（依赖 popper 1.4.0 / presence 1.1.11，与本地一致），并在**根** `package.json` 加 `overrides`（workspace 只有根部生效），把 `dismissable-layer` 钉到 1.2.1、`focus-scope` 钉到 1.3.1，装完 `npm ls @radix-ui/react-dismissable-layer` 必须只有一份。
- A2（建议与 A1 一起）：加 `@radix-ui/react-direction`（1 个文件），让 Radix 内部的箭头、碰撞与 `start/end` 一起镜像。不加时我们自己按 dir 解析方位，但碰撞与箭头不镜像。
- B：不加任何依赖，用已有 Popover 自建 tooltip（自写 delay、grace、`aria-describedby`、禁止抢焦点），RTL 靠 CSS 逻辑属性兜。
- C：把整个 Radix 家族升到最新再装 tooltip；最干净，但要重验 11 个 import Radix 的文件。

代价：A1 约 1 天；A2 +0.5 天；B 约 3 天且测试面更大；C 约 2 天但回归面最广。

### Q-002 是否采用「overlay root + 深度 z」

现状：所有浮层挤在同一个 z 轴上，且顺序是错的（popover 80 < menu 90 < modal 100），嵌套必被盖。

- A（推荐）：新增 `#kern-overlay-root`（`#root` 兄弟、独立堆叠上下文），全局只留 `--z-overlay-root:1000` 与 `--z-toast:90`，层内 z 由深度算 `10*depth`。嵌套永远在上，页内 z 不再参与竞争。
- B：只重排数值（popover 110、menu 115、modal 120…）。改动更小，但嵌套两层以上仍会互相压，Modal 里的菜单还是会被更上层的 Popover 盖。
- C：不新增容器，每层 portal 到上一层的 DOM 内。无需 z，但祖先 `transform`/`overflow` 会连带影响，且 Modal 背景滚动锁更难写。

### Q-003 组件计数（34→38）怎么写

三处写死了数字：`coverage.test.ts:17`、`registry.test.ts:5`（34）、`pages.test.ts:8`（46）。

- A（推荐）：新增 `docs/scripts/counts.ts` 导出 `{ components: 38 }`，三处引用；`pages.test.ts` 改 `registry.length + guides.length + 1`。保留「少登记会红」，只维护一个常量。
- B：三处各自改数字。最直白，下次补件还要改三遍。
- C：全部改成 `registry.length`。再也不用改，但漏登记永远不红。

### Q-004 `inert` 本期是否收紧（`useInertRoot` MEDIUM，5 调用方 / 57 流程）

事实修正：实际调用方是 Modal / ComboBox / **MultiComboBox** / AsyncComboBox / RowActionMenu（DateField 没有）。而 `hint`/`popover` 层若也 inert，tooltip 悬停后第一次点击会落在 inert 背景上被吞——这是最常见的交互路径。

- A（推荐）：`inert` 降为 tier 能力位，`hint`/`popover` 不 inert，`menu`/`select`/`modal` 维持 inert。函数语义（计数式）不动，只改调用条件；每个收敛文件记 before/after 断言。
- B：全层都 inert，与现状最接近，但 tooltip 首击被吞的缺陷保留。
- C：本期完全不动，等二期。风险最低，但 ComboBox/Async/Multi 收敛后行为会和现在不一致且没人记录。

## 交付视图

| 阶段 | 任务 | 状态 |
|---|---|---|
| 地基 | T-001 / T-001b / T-001c / T-002..T-004 | todo |
| 内核 | T-005..T-007 | todo |
| 组件 | T-008..T-011 | todo |
| 收敛 | T-012a..d → T-013 | todo |
| 缺件 | T-014..T-020 | todo |
