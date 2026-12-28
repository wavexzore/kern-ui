# Figma 库对接

文件：`Kern UI — Library` · https://www.figma.com/design/1Zuqzi81R2jlX1yln5TJc2
版本记录：`v1.2.0 表单与浮层原语`，file_version_id `2437975758781247557`（前一版 `v1.0.0 库骨架`，`2437890576689370219`）

Figma 是**视图**，不是真相源。任何改动先进仓库（`tokens/core.json`、`contracts.ts`），跑绿门禁后再回填本库。

## 已完成

| 页 | 内容 |
|---|---|
| `00 封面` | 版本、维护规则、真相源、发布与废弃约定 |
| `01 基础 Foundations` | 56 个变量全部绑定为色板 / 字号标尺 / 间距标尺 |
| `02 动作 Action` | `Trigger` 组件集（variant × size 15 变体）+ `Trigger / 状态` 集（default/hover/focus-visible/disabled/loading）+ 使用板 |
| `03 表单 Form` | `FormField`（5 状态）`TextField` / `TextArea`（各 4 状态）`CheckBox`（5 状态）`ToggleSwitch`（5 状态）+ 使用板 |
| `05 数据 Data` | `StatusTag` 组件集（tone 7 变体）+ 使用板 |
| `07 浮层 Overlay` | `Modal`（md 560 / lg 880）+ 遮罩内使用板 |
| `09 规范` | 命名、页面与母版约定、发布五步、禁止项、变更记录 |
| `_DRAFT` | 草稿区，产品方不得引用 |

变量集合：Surface / Line / Ink / Accent / Signal / Focus / Font family / Type scale / Size / Space / Shape / Motion（共 56 个，与 `build/figma/variables.json` 一致）。

## 待补

- `04 布局` `06 反馈` `08 页面模板` 三页仍空；下一步 InlineAlert / RecordTable / PageHeader，最后页面模板。
- 变量目前只有 Light 单一模式；多品牌或多密度再开第二个 mode（Organization/Enterprise 档）。

## 必须在 Figma UI 里做的三件事

1. `Assets → Publish` 发布本文件为团队库（MCP 不能代替）。
2. 把文件移进独立项目，权限收到只有维护者可编辑。
3. 在消费方文件 `Assets → Enable` 本库；品牌差异走变量 mode，不复制组件。

## 对账规则

- 变体名逐字等于 `contracts.ts` 的 state id，代码与 Figma 才能机器比对。
- 组件名 = registry slug（`Trigger` ↔ `trigger`）。
- 发布顺序：先 git tag 与 npm，后 publish 本库；Figma 永远滞后一版。
