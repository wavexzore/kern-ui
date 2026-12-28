# Figma 库对接

文件：`Kern UI — Library` · https://www.figma.com/design/1Zuqzi81R2jlX1yln5TJc2
版本记录：`v1.6.0 页签与两种吸底条`，file_version_id `2437992053361604328`（前一版 `v1.5.0 组合框与日期字段`，`2437991264157079059`）

Figma 是**视图**，不是真相源。任何改动先进仓库（`tokens/core.json`、`contracts.ts`），跑绿门禁后再回填本库。

## 已完成

| 页 | 内容 |
|---|---|
| `00 封面` | 版本、维护规则、真相源、发布与废弃约定 |
| `01 基础 Foundations` | 56 个变量全部绑定为色板 / 字号标尺 / 间距标尺 |
| `02 动作 Action` | `Trigger` 组件集（variant × size 15 变体）+ `Trigger / 状态` 集（default/hover/focus-visible/disabled/loading）+ 使用板 |
| `03 表单 Form` | `FormField`（5 状态）`TextField` / `TextArea`（各 4 状态）`CheckBox`（5 状态）`ToggleSwitch`（5 状态）`RadioGroup`（4 状态）`ComboBox`（6 状态）`DateField`（4 状态）+ 使用板 |
| `04 布局 Layout` | `PageHeader` / `Panel` / `Toolbar` 各一母版，`TabSet`（4 状态）`BulkActionBar`（3 状态）`SaveBar`（4 状态）+ 使用板 |
| `05 数据 Data` | `StatusTag` 组件集（tone 7 变体）+ 使用板；`RecordTable`（6 状态）+ 使用板 |
| `06 反馈 Feedback` | `InlineAlert`（tone 4 变体）+ `EmptyState`（kind 6 变体）+ 使用板 |
| `07 浮层 Overlay` | `Modal`（md 560 / lg 880）+ 遮罩内使用板 |
| `08 页面模板 Patterns` | 列表 / 详情 / 设置三套骨架（只组装原语）+ 允许与禁止说明 |
| `09 规范` | 命名、页面与母版约定、发布五步、禁止项、变更记录 |
| `_DRAFT` | 草稿区，产品方不得引用 |

变量集合：Surface / Line / Ink / Accent / Signal / Focus / Font family / Type scale / Size / Space / Shape / Motion（共 56 个，与 `build/figma/variables.json` 一致）。

## 待补

- 十页结构已全部有内容，但 34 条契约里只入库 20 条，剩 14 条待补，按页面归位：
  - `03 表单`：multi-combo-box / async-combo-box
  - `05 数据`：metric / pagination / description-list
  - `06 反馈`：skeleton / toast
  - `07 浮层`：row-action-menu / command-palette
  - `05 数据` 或 `08`：chart-frame / qr-code-panel / file-drop-zone / code-block / ip-list-editor
- 每个新组件都要配使用板；模板页里手搭的临时件（分页、状态徽标）等对应组件入库后替换为实例。
- 变量目前只有 Light 单一模式；多品牌或多密度再开第二个 mode（Organization/Enterprise 档）。

## 必须在 Figma UI 里做的三件事

1. `Assets → Publish` 发布本文件为团队库（MCP 不能代替）。
2. 把文件移进独立项目，权限收到只有维护者可编辑。
3. 在消费方文件 `Assets → Enable` 本库；品牌差异走变量 mode，不复制组件。

## 对账规则

- 变体名逐字等于 `contracts.ts` 的 state id，代码与 Figma 才能机器比对。
- 组件名 = registry slug（`Trigger` ↔ `trigger`）。
- 发布顺序：先 git tag 与 npm，后 publish 本库；Figma 永远滞后一版。
