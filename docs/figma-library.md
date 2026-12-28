# Figma 库对接

文件：`Kern UI — Library` · https://www.figma.com/design/1Zuqzi81R2jlX1yln5TJc2
版本记录：`v2.1.1 列表模板分页换实例`，file_version_id `2438020628287548215`（前一版 `v2.1.0 图表与结构件，契约全覆盖`，`2437993798198472306`）

Figma 是**视图**，不是真相源。任何改动先进仓库（`tokens/core.json`、`contracts.ts`），跑绿门禁后再回填本库。

## 已完成

| 页 | 内容 |
|---|---|
| `00 封面` | 版本、维护规则、真相源、发布与废弃约定 |
| `01 基础 Foundations` | 56 个变量全部绑定为色板 / 字号标尺 / 间距标尺 |
| `02 动作 Action` | `Trigger` 组件集（variant × size 15 变体）+ `Trigger / 状态` 集（default/hover/focus-visible/disabled/loading）+ 使用板 |
| `03 表单 Form` | `FormField`（5 状态）`TextField` / `TextArea`（各 4 状态）`CheckBox`（5 状态）`ToggleSwitch`（5 状态）`RadioGroup`（4 状态）`ComboBox`（6 状态）`DateField`（4 状态）`MultiComboBox`（4 状态）`AsyncComboBox`（5 状态）+ 使用板 |
| `04 布局 Layout` | `PageHeader` / `Panel` / `Toolbar` 各一母版，`TabSet`（4 状态）`BulkActionBar`（3 状态）`SaveBar`（4 状态）+ 使用板 |
| `05 数据 Data` | `StatusTag`（tone 7 变体）`RecordTable`（6 状态）`Metric` `Pagination`（4 状态）`DescriptionList`（2 状态）`ChartFrame`（3 状态）`QRCodePanel`（4 状态）`FileDropZone`（5 状态）`CodeBlock`（4 状态）`IpListEditor`（6 状态）+ 三块使用板 |
| `06 反馈 Feedback` | `InlineAlert`（tone 4 变体）+ `EmptyState`（kind 6 变体）`Skeleton`（2 状态）`Toast`（4 状态）+ 使用板 |
| `07 浮层 Overlay` | `Modal`（md 560 / lg 880）`RowActionMenu`（3 状态）`CommandPalette`（5 状态）+ 遮罩内使用板 |
| `08 页面模板 Patterns` | 列表 / 详情 / 设置三套骨架（只组装原语，分页用 `Pagination` 实例）+ 允许与禁止说明 |
| `09 规范` | 命名、页面与母版约定、发布五步、禁止项、变更记录 |
| `_DRAFT` | 草稿区，产品方不得引用 |

变量集合：Surface / Line / Ink / Accent / Signal / Focus / Font family / Type scale / Size / Space / Shape / Motion（共 56 个，与 `build/figma/variables.json` 一致）。

## 待补

- 34 条契约已全部入库，组件与契约覆盖率对齐；后续只随契约新增补件。
- 每个新组件都要配使用板；模板页里手搭的临时件（分页、状态徽标）等对应组件入库后替换为实例。
- 变量目前只有 Light 单一模式；多品牌或多密度再开第二个 mode（Organization/Enterprise 档）。

## 发布状态

- 文件已移入 Team project，并完成 **首次 Publish**（v2.1.0，47 项变更：34 套组件集 + 56 变量 + 服务端样式）。
- 链接权限收到 **团队内可访问**（原为 Anyone can view），页面级编辑权仅维护者。
- 已发布库在本文件内自动启用；外部文件需 `Assets → Enable` 后引用，品牌差异走变量 mode，不复制组件。
- 后续改版：先改仓库跑绿门禁，再回填本库并 `Assets → Publish changes`，**每次发布都要写变更说明**。
- 只有组件集、样式、变量变了才需要 Publish；`08 模板`这类示例框架改动只是文件版本，发布面板会显示 `Unchanged`，用 `save_file_version` 记录即可。

## 对账规则

- 变体名逐字等于 `contracts.ts` 的 state id，代码与 Figma 才能机器比对。
- 组件名 = registry slug（`Trigger` ↔ `trigger`）。
- 发布顺序：先 git tag 与 npm，后 publish 本库；Figma 永远滞后一版。
