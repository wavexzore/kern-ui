# 组件 API 与交互契约

> **基线：** `master@e04b8f09`
> **范围：** 34 个 P0 组件（C-001~C-027、C-034~C-040）；P1 见 `06 §3`，不在此文。
> **上位规范：** `07-新UI设计规范.md`
> **用途：** 定义每个 P0 组件的公开 API、状态、键盘、ARIA、token 与禁止项；实现与测试按此表逐项验收。
> **规则：** 表里没有的自定义 prop 不得擅自新增（继承的 DOM props 除外）；确需新增先改本文件并在 `08` 记录评审。

---

## 0. 全局约定

### 0.1 类型与组合

- React 19：`ref` 作为普通 prop，不写 `forwardRef`。
- 多态统一 `asChild?: boolean`（Radix `Slot`），默认 `false`；`asChild` 时只允许单一 React 元素。
- 变体用 `variant`、`size`、`tone` 联合类型 + CVA；禁止 `isPrimary`、`isDanger` 等布尔堆叠。
- `className` 永远透传并最后合并（`cn`）。
- 有状态组件统一 `data-state="open|closed|checked|unchecked|active|disabled"`，样式挂 data 属性。
- 组件不 import router/store/query/i18n；文案走 props，格式化走 `Intl`，`locale` 由调用方传入。
- 除 `Trigger` 外不得默认提交表单；`Trigger` 默认 `type="button"`，显式 `type="submit"` 才提交。

### 0.2 受控/非受控

有值组件统一：

```ts
type Controllable<T> = {
  value?: T
  defaultValue?: T
  onValueChange?: (value: T) => void
}
```

`value !== undefined` 即受控；受控时内部不写值。禁止半受控（value 变了但内部另存）。

### 0.3 状态矩阵（每个交互组件必须实现）

机器可读副本在 `packages/kern-ui/src/contracts.ts`（按 slug 维护，registry 导出时挂载），`src/__tests__/contract.test.ts` 校验：选择器必须能在 `kern.css` 命中、token 必须在 `tokens/core.json` 且不越白名单。改本表必须同步改 contracts.ts；新增组件无契约即测试失败。

| 状态 | 视觉 | 语义 |
|---|---|---|
| default | token 基线 | — |
| hover | `--screen`/`--accent-soft` | — |
| focus-visible | 2px `--focus-ring`，offset 2 | 仅键盘 |
| active | 位移 0 或 `--ink-2` | `aria-pressed`（如适用） |
| disabled | opacity .38，`pointer-events:none` | `disabled` 或 `aria-disabled` |
| loading | 左侧 Spinner，宽度不跳 | `aria-busy=true` |
| error | `--signal` 边框 + 下方 `.kern-form-field__error`（`--danger` 字） | `aria-invalid=true` |
| readonly | `--well` 底 | `readOnly` |

### 0.4 通用 ARIA 责任

| 责任 | 组件 | 调用方 |
|---|---|---|
| 可访问名 | FormField 生成 label→id；IconTrigger 强制 label | 提供 `label`/`aria-label` |
| 错误关联 | FormField 生成 error id + `aria-describedby` | 传 `error` |
| 焦点圈 | Modal/ComboBox/Menu 用 Radix | 不得 `outline:none` 无替代 |
| 状态播报 | 每条 Toast 按类型 `role=status`/`alert` | 不重复播报 |
| 键盘 | 组合件实现完整键位 | 不拦截默认 Tab |

### 0.5 CSS 契约

- 组件只用 `.kern-*` 类；类名属于公开 API，重命名算 breaking。
- 禁止内联 style，除动态列宽 `--kern-cols`、进度值 `--kern-value`。
- 禁止 `@apply`；允许 `@layer components` 内普通 CSS。
- 文本方向用 `dir` 属性继承；布局只用逻辑属性（`margin-inline-*`、`inset-inline-*`），不用 `left/right`。
- 内置文案类 `.kern-sr-only` 供组件播报，不得由页面复制。

### 0.6 文案与 KernProvider

`src/kern` 不 import i18n，但必须有本地化兜底：

```ts
type KernLabels = {
  close: string; clear: string; loading: string; noResults: string; required: string; optional: string
  showPassword: string; hidePassword: string; selectAllPage: string
  selectRow: (name: string) => string; bulkActions: string; clearComboBoxion: string
  moreActions: (name: string) => string; removeStatusTag: (name: string) => string
  previousMonth: string; nextMonth: string; today: string; chooseDate: string
  sortAsc: (column: string) => string; sortDesc: (column: string) => string
  page: (n: number) => string; previousPage: string; nextPage: string
  copy: string; copied: string; dropFile: string; confirmFailed: string
  toc: string; source: string; qrStatus: (status: 'pending' | 'paid' | 'expired') => string; maxHint: (n: number) => string; search: string; retry: string; statusLabel: (status: string) => string
  fileType: (name: string) => string; fileCount: (n: number) => string
  refresh: string; reset: string; last7: string; last30: string; thisMonth: string
  noData: string; ipDuplicate: (rows: string) => string; save: string; unsaved: string
  total: (n: number) => string; threshold: (label: string, value: number) => string
  expand: string; collapse: string; add: string; ipInvalid: (rows: string) => string; srApi: string
}
type KernProviderProps = { locale: string; dir?: 'ltr' | 'rtl'; labels?: Partial<KernLabels>; children: ReactNode }
```

内置文案均为 string（带参为函数）；组件只准用这些 key，禁止裸中文/英文：`labels.close/clear/loading/noResults/required/optional/showPassword/hidePassword/selectAllPage/selectRow/bulkActions/clearComboBoxion/moreActions/removeStatusTag/previousMonth/nextMonth/today/chooseDate/sortAsc/sortDesc/page/previousPage/nextPage/copy/copied/dropFile/confirmFailed/toc/source/qrStatus/maxHint/search/retry/statusLabel/fileType/fileCount/refresh/reset/last7/last30/thisMonth/noData/ipDuplicate/total/threshold/save/unsaved/expand/collapse/add/ipInvalid/srApi`。

- 应用在 `Providers` 最外层挂一次，传入当前语言与翻译后的 labels。
- `useKern()` 提供 `locale/labels/dir`；组件不再出现裸 `"Close"`、`"required"`。
- `locale` 以 `zh` 开头用内置 zh 文案，其余用 en；`labels` 深合并覆盖；Provider 缺失时用 en 并 dev warn。
- 日期/数字用 `Intl` + `useKern().locale`。

---

## 1. Trigger

```ts
type TriggerBase = Omit<React.ComponentPropsWithoutRef<'button'>, 'children'> & {
  variant?: 'primary' | 'default' | 'text' | 'danger' | 'chip'
  size?: 'sm' | 'md' | 'lg'
  icon?: ReactNode          // 左侧图标
  loading?: boolean
  emphasis?: 'outline' | 'solid'  // 仅 danger 生效
  asChild?: boolean
}
type TriggerProps = TriggerBase & (
  | { children: ReactNode; 'aria-label'?: string }
  | { children?: never; 'aria-label': string }   // icon-only
)
```

| 项 | 契约 |
|---|---|
| 尺寸 | md 34 / sm 28 / lg 40（登录、支付）；chip 24；icon-only 30×30 |
| 变体 | primary 黑底白字；default 白底 1px `--line-strong`；text 透明；danger `--danger` 字 + `--line-strong` 边；chip `--well` |
| danger 强调 | `danger emphasis="solid"` 用 `--signal` 底 + `--on-signal` 字；仅“破坏性确认主按钮”或每屏唯一破坏性主动作 |
| 默认 | `type="button"` |
| 禁用 | `disabled`，loading 同时禁点并 `aria-busy` |
| icon-only | 类型层要求 `aria-label`（`children` 为空时）；运行时 dev warn |
| 禁止 | 渐变、圆角、阴影；页面手拼 `className="kern-trigger"` |

键盘：Enter/Space 原生。`asChild` 时语义由子元素决定，组件只透传 `aria-busy`；spinner/icon 由子元素负责。

---

## 2. FormField

```ts
type FormFieldProps = {
  label: ReactNode
  htmlFor?: string        // 不传则 useId 并注入子控件
  hint?: ReactNode
  error?: ReactNode
  required?: boolean
  optional?: boolean
  group?: boolean          // RadioItem/MultiComboBox 组：label 用 aria-labelledby
  children: ReactElement   // 必须接收 id/aria-*
}
```

| 项 | 契约 |
|---|---|
| id | `useId` 生成 `field-<n>`；子元素已有 id 则尊重；用 `cloneElement` 注入，子元素必须接收 `id/aria-*`，否则 dev 模式 warn |
| error | id=`<fieldId>-error`，`role=alert`，注入 `aria-invalid`/`aria-describedby` |
| hint | id=`<fieldId>-hint`；有 error 时 error 优先 |
| required | 渲染 `*` + `aria-required`，后缀用 `labels.required` |
| optional | 渲染 `labels.optional` 弱文字，二者互斥 |
| 禁止 | 只渲染 label 不关联控件 |

键盘：无；点击 label 聚焦控件。

---

## 3. TextField / TextArea / SearchTextField

```ts
type TextFieldProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange'> & {
  value?: string
  defaultValue?: string
  onValueChange?: (v: string) => void
  size?: 'sm' | 'md' | 'lg'
  clearable?: boolean
  prefix?: ReactNode
  suffix?: ReactNode
  invalid?: boolean
}
```

| 项 | 契约 |
|---|---|
| type | text/email/password/search/number/url/tel/time |
| password | 眼睛按钮，`aria-label` 在 `labels.showPassword/hidePassword` 间切换，`aria-pressed` |
| clearable | 有值显示 X，点击清空并聚焦；`aria-label=labels.clear` |
| search | 必带 `maxLength`（默认 200）、放大镜、`type=search` |
| 尺寸 | 34/28，textarea min 82 |
| 禁止 | 把校验逻辑写进组件；用 placeholder 代替 label |

键盘：输入原生；Esc 清空仅 search 且 `clearable`。

---

## 4. ComboBox / MultiComboBox / AsyncComboBox

三者共用 `ComboBoxOption`：

```ts
type ComboBoxOption = { value: string; label: string; disabled?: boolean; indent?: number; description?: string }
```

### 4.1 ComboBox

```ts
type ComboBoxProps = {
  value?: string; defaultValue?: string; onValueChange?: (v: string) => void
  options: ComboBoxOption[]; placeholder?: string; clearable?: boolean
  size?: 'sm' | 'md' | 'lg'; disabled?: boolean; invalid?: boolean
  id?: string; 'aria-label'?: string; name?: string
}
```

| 项 | 契约 |
|---|---|
| 空值 | 外部 `''` 映射 Radix 哨兵 `\u0000` |
| 触发器 | `aria-labelledby` 指向 FormField label；无 label 时要求 `aria-label` |
| 弹层 | portal；`sideOffset=6`；`maxHeight 320`；内部滚动 |
| 键盘 | ↑↓/Home/End/Enter/Esc/字符搜索（Radix） |
| 空选项 | 渲染 `EmptyState` 小号，不显示空白面板 |
| 清除 | `clearable` 时 trigger 内 clear 按钮，`aria-label=labels.clear` |
| 占位 | `placeholder` 用 `--ink-3`；不作为 label |
| 禁止 | 原生 `<select>`（除移动端降级） |

### 4.2 MultiComboBox

```ts
type MultiComboBoxProps = {
  value?: string[]; defaultValue?: string[]; onValueChange?: (v: string[]) => void
  options: ComboBoxOption[]; placeholder?: string; max?: number; maxHint?: string
  disabled?: boolean; invalid?: boolean; id?: string; 'aria-label'?: string
}
```

| 项 | 契约 |
|---|---|
| 语义 | `role=listbox aria-multiselectable=true`；option `aria-selected` |
| 输入 | 弹层内搜索框，不放在 trigger |
| 上限 | `max?: number`，超出禁用未选项并提示 `maxHint` |
| 已选 | trigger 显示前 2 个 tag（含删除键，`aria-label=labels.removeStatusTag(label)`）+ `+n` |
| 键盘 | ↑↓/Space/Enter/Esc；Backspace 删最后一个 |
| 禁止 | 用 `li` 套 `button` 破坏 option 语义 |

### 4.3 AsyncComboBox

```ts
type AsyncComboBoxProps = {
  value?: string; onValueChange?: (v: string) => void
  loadOptions: (query: string, signal: AbortSignal) => Promise<ComboBoxOption[]>
  defaultOptions?: ComboBoxOption[]; debounceMs?: number; minChars?: number
  placeholder?: string; clearable?: boolean; id?: string; 'aria-label'?: string
}
```

| 项 | 契约 |
|---|---|
| 加载 | `loadOptions(query, signal)`；`debounceMs` 默认 300，`minChars` 默认 1 |
| 竞态 | AbortController 取消旧请求；只接受最新 seq |
| 失败 | 面板内 `InlineAlert` + 重试；不清空已选值 |
| 空/加载 | 分别渲染空态与骨架，不得同形 |
| 缓存 | 无内置缓存；调用方可传 `defaultOptions` |
| 禁止 | 组件内直接 import api 客户端 |

---

## 5. CheckBox / RadioItem / ToggleSwitch

```ts
type CheckBoxProps = { checked?: boolean; defaultChecked?: boolean; indeterminate?: boolean
  onCheckedChange?: (v: boolean) => void; disabled?: boolean; id?: string; 'aria-label'?: string }
type RadioGroupProps = { value?: string; defaultValue?: string; onValueChange?: (v: string) => void
  orientation?: 'horizontal' | 'vertical'; disabled?: boolean; 'aria-label'?: string }
type RadioItemProps = { value: string; disabled?: boolean; children: ReactNode }
type ToggleSwitchProps = { checked?: boolean; defaultChecked?: boolean; onCheckedChange?: (v: boolean) => void
  disabled?: boolean; loading?: boolean; 'aria-label'?: string }
```

| 组件 | 契约 |
|---|---|
| CheckBox | Radix；`checked`/`indeterminate`；`aria-checked=mixed`；点击 label 可切换 |
| RadioItem | Radix RadioGroup；组内方向键；必须 FormField 关联 |
| ToggleSwitch | `role=switch`；`aria-checked`；Space 切换；loading 时禁点但保持宽度 |

三者都必须支持 `disabled` 与 `aria-label`（无可见 label 时）。

---

## 6. DateField

```ts
type DateFieldProps = {
  mode?: 'single' | 'range'
  value?: string | { from: string; to: string }
  onChange?: (v: string | { from: string; to: string }) => void
  min?: string; max?: string
  presets?: Array<{ label: string; from: string; to: string }>
  locale?: string
  timeZone?: string
}
```

| 项 | 契约 |
|---|---|
| 输入 | 只读文本框 + `react-day-picker` 日历弹层；允许手工输入 `YYYY-MM-DD` |
| 日历 | `react-day-picker` 提供 `grid` 与方向键；范围选择用 `mode="range"` |
| 区间 | 起止高亮，hover 预览；先选起点后选终点 |
| 快捷 | 今日/近 7 天/近 30 天/本月；`presets` 未传时用 `labels.today` + 内置近 7/30 |
| 时区 | 显示 `timeZone` 标签，不做换算 |
| 禁止 | 42 个日期全 tab 停点；静默吞非法日期 |

---

## 7. PageHeader / Toolbar / Panel / Metric

```ts
type PageHeaderProps = { kicker?: string; title: ReactNode; description?: ReactNode
  actions?: ReactNode; headingLevel?: 'h1' | 'h2' }
type ToolbarProps = { search?: ReactNode; filters?: ReactNode; actions?: ReactNode
  columns?: ReactNode; refresh?: ReactNode; children?: ReactNode }
type PanelProps = { title: ReactNode; description?: ReactNode; actions?: ReactNode
  children: ReactNode; foot?: ReactNode; id?: string }
type MetricProps = { label: string; value: ReactNode; note?: ReactNode
  delta?: { value: number; dir: 'up' | 'down'; label: string }; tone?: 'neutral' | 'warn' | 'danger' }
```

| 组件 | 契约 |
|---|---|
| PageHeader | `kicker/title/description/actions`；详情页 `<h1>`，列表页只用 actions row；`actions` ≤2，primary ≤1；标题衬线 35 |
| Toolbar | 单行固定顺序 search/filters/columns/refresh/actions；分段筛选用 `TabSet variant=segmented`；移动端横向滚动不换行 |
| Panel | `title/description/actions/children/foot`；`useId` 生成标题 id + `aria-labelledby`；标题 18.5；无阴影零圆角 |
| Metric | `label/value/note/delta/tone`；金额/比率 `font-variant-numeric: tabular-nums`；空值 `—`；delta 需带 `aria-label` 说明方向 |

---

## 8. RecordTable

```ts
type RecordColumn<T> = {
  key: string
  header: ReactNode
  width?: string          // colgroup width
  align?: 'left' | 'right'
  sortable?: boolean
  render: (row: T) => ReactNode
}
type RecordTableBase<T> = {
  rows: T[]
  columns: RecordColumn<T>[]
  rowKey: (row: T) => string
  caption: string                  // 始终渲染；默认 sr-only
  captionVisible?: boolean
  sort?: { key: string; dir: 'asc' | 'desc' }
  onSortChange?: (s: { key: string; dir: 'asc' | 'desc' } | undefined) => void
  rowHeaderKey?: string          // 首列渲染 th scope=row
  onRowClick?: (row: T) => void
  stickyActions?: boolean
  empty?: ReactNode
  loading?: boolean
  footer?: ReactNode
}
type RecordTableProps<T> = RecordTableBase<T> & (
  | { selectable: true; selected: Set<string>; onSelectedChange: (next: Set<string>) => void }
  | { selectable?: false; selected?: never; onSelectedChange?: never }
)
```

| 项 | 契约 |
|---|---|
| DOM | `<table><caption><colgroup><thead><tbody>`；`th scope=col`；`rowHeaderKey` 列用 `th scope=row`；caption 默认 `.kern-sr-only`，`captionVisible` 才显示 |
| 选择 | 表头复选框 `aria-label=labels.selectAllPage` + indeterminate；行 `aria-label=labels.selectRow(主列文本)`；只增删当前页 key，保留其他页；`selected.size` 为跨页总数 |
| 排序 | `onSortChange` 存在时才可点；`sortable` 表头内 `<button aria-label=labels.sortAsc/sortDesc(header)>`，`th aria-sort`；asc→desc→清除（undefined）；页面用 `stableSort` |
| 操作列 | 首期最后一列，sticky right；`fixed` 布局 + `--card` 底 + 左侧线 |
| 空/忙 | 空态 `<tr><td colSpan>`；忙时保留行高、`aria-busy` + 覆盖 Skeleton；`footer` 是 `tfoot` 汇总行（不放分页） |
| 行点击 | 仅主列链接；`onRowClick` 不覆盖内部按钮 |
| 横向 | 容器 `overflow:auto`；页面不得再包一层 |
| 禁止 | div grid 假表格；无 caption 的明细表；把分页写进组件 |

---

## 9. Pagination / BulkActionBar / RowActionMenu

```ts
type PaginationProps = { page: number; pageSize: number; total: number
  onPageChange: (p: number) => void; onPageSizeChange?: (s: number) => void
  pageSizes?: number[]; 'aria-label': string }
type BulkActionBarProps = { count: number; actions: ReactNode; onClear: () => void }
type RowActionItem = { label: string; icon?: ReactNode; onSelect: () => void; danger?: boolean; visible?: boolean }
type RowActionMenuProps = { items: RowActionItem[]; label: (rowLabel: string) => string }
```

| 组件 | 契约 |
|---|---|
| Pagination | `page/pageSize/total/onPageChange/onPageSizeChange`；页大小 10/20/50/100（默认 20）；页码窗口 7（1 + 首末 + 省略）；`nav aria-label` |
| BulkActionBar | `count/actions/onClear`；`role=region aria-label=labels.bulkActions`；sticky bottom 12；移动端 bottom 0；Esc 清空 |
| RowActionMenu | `items: { label, icon?, onSelect, danger?, visible? }[]`；≤2 直显，>2 进“更多”（`aria-label=labels.moreActions(rowLabel)`）；菜单 `role=menu` |

越页规则：数据减少导致 `page > totalPages` 时，调用方必须钳制；组件在受控模式下比较后回调 `onPageChange(clampPage(page,totalPages))` 一次（相等不回调），避免死循环。

---

## 10. StatusTag / EmptyState / Skeleton / InlineAlert

```ts
type StatusTagProps = { tone?: 'neutral' | 'strong' | 'outline' | 'danger' | 'warn' | 'info' | 'ok'; children: ReactNode }
type EmptyStateProps = { kind: 'empty' | 'no-match' | 'out-of-range' | 'result' | '403' | '404'
  title: ReactNode; description?: ReactNode; action?: ReactNode; code?: string }
type SkeletonProps = { lines?: number; width?: string; height?: string; round?: boolean }
type InlineAlertProps = { tone: 'info' | 'success' | 'warn' | 'error'; title?: ReactNode
  children: ReactNode; action?: ReactNode; onClose?: () => void }
```

| 组件 | 契约 |
|---|---|
| StatusTag | `tone`：neutral `--ink-2`；strong 黑底白字；outline 边；danger `--danger`；warn `--warning`；info `--info`；ok `--ink-2`；底一律 `--accent-soft`；只做静态标签 |
| EmptyState | `kind: empty/no-match/out-of-range/result/403/404`；`title/description/action`；图标 34px 框；动作 ≤1；403/404 可带 `code` |
| Skeleton | `lines/width/height/round`；`aria-hidden` + 外层 `aria-busy`；不改变容器尺寸 |
| InlineAlert | `tone: info/success/warn/error`；error `role=alert`；可带 `action`；仅 `onClose` 时显示关闭（`labels.close`） |

---

## 11. Modal

```ts
type ModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  kicker?: string
  title: string
  description?: string
  size?: 'md' | 'lg'      // 560 / 880
  busy?: boolean
  children: ReactNode
  footer?: ReactNode
}
type ConfirmOptions = {
  title: string; description?: string; confirmText?: string; cancelText?: string
  danger?: boolean; onConfirm?: () => Promise<void>
}
type ConfirmProviderProps = { children: ReactNode }
declare function confirm(options: ConfirmOptions): Promise<boolean>
```

| 项 | 契约 |
|---|---|
| 结构 | 固定头（kicker+标题+关闭）→ 滚动 body → 固定 foot；`max-height:min(780px,calc(100dvh - 48px))`；390 全宽 |
| id | `useId` 生成 title/desc，`aria-labelledby`/`aria-describedby` |
| 焦点 | 打开聚焦首个可编辑控件或关闭键；关闭还焦触发元素 |
| 关闭 | Esc、关闭键（`aria-label=labels.close`）、遮罩；`busy` 时遮罩不关，Esc 仍可关 |
| 重置 | 关闭后由调用方卸载或显式 reset；组件提供 `onOpenChange(false)` |
| 宿主 | `ConfirmProvider` 挂在 `AppProviders`，只保留一个实例；`confirm()` 从 context 取 |
| 确认 | `confirm(options)` 返回 `Promise<boolean>`；同一 Modal 外壳；Provider 缺失时 resolve(false) 并 warn |
| 异步确认 | `onConfirm?: () => Promise<void>`：点击后 `busy`，resolve 才关闭并 resolve(true)；reject 保持打开、显示 `error.message`（缺省 `labels.confirmFailed`）、busy 复位；Esc/取消 resolve(false)；Provider 卸载时未决 promise 全部 resolve(false)；第二次调用排队 |
| 禁止 | 自绘 backdrop；固定 id；无 title |

---

## 12. Toast

```ts
type ToastOptions = { duration?: number; id?: string }
type ToastProviderProps = { children: ReactNode; max?: number }
declare const toast: {
  success(message: string, o?: ToastOptions): void
  error(message: string, o?: ToastOptions): void
  warning(message: string, o?: ToastOptions): void
  info(message: string, o?: ToastOptions): void
}
```

| 项 | 契约 |
|---|---|
| 位置 | 顶部居中 20；宽 `min(380px,calc(100vw - 32px))`，移动端左右 16 |
| 队列 | 最多 3 条；同 id 更新不叠加；默认 3.6s |
| 语义 | 容器无 live role；每条 `role=status`（error 用 `role=alert`）+ `aria-atomic=true`，同条只播报一次 |
| 操作 | 关闭按钮（`labels.close`）；hover 或 `focus-within` 暂停计时 |
| 宿主 | `ToastProvider` 挂 `AppProviders`，默认 max=3；未挂载时 console.warn 且不抛错 |
| 禁止 | 底部 toast；无关闭；把 toast 当表单错误唯一反馈 |

---

## 13. TabSet

```ts
type TabSetProps = {
  variant?: 'underline' | 'segmented'
  value?: string
  defaultValue?: string
  onValueChange?: (v: string) => void
  items: Array<{ value: string; label: ReactNode; content: ReactNode; badge?: ReactNode }>
  keepMounted?: boolean
  ariaLabel: string
}
```

| 项 | 契约 |
|---|---|
| 语义 | Radix tablist/tab/tabpanel；`aria-controls`；roving tabIndex |
| 键盘 | ←→/Home/End；Enter 不切换（焦点即激活） |
| 挂载 | 默认只挂当前；`keepMounted` 用于保草稿 |
| URL | 组件不管；调用方通过 `value` 绑定 `?tab=` |
| 禁止 | 手写 `role=tab`；方向键缺失 |

---

## 14. CommandPalette

```ts
type PaletteItem = { id: string; label: string; group: string; keywords?: string[]; icon?: ReactNode; onSelect: () => void }
type CommandPaletteProps = { open: boolean; onOpenChange: (v: boolean) => void
  items: PaletteItem[]; label: string; loading?: boolean; placeholder?: string; onSelect?: (item: PaletteItem) => void }
const useCommandPalette: () => { open: boolean; setOpen: (v: boolean) => void }
```

| 项 | 契约 |
|---|---|
| 结构 | `cmdk` 提供 `combobox`/`listbox` 与 `aria-activedescendant`，外层用 `Modal` 外壳，`title=label`（视觉隐藏） |
| 焦点 | 焦点始终在输入框；↑↓ 移动 activedescendant；Tab 到关闭键；Shift+Tab 回输入；结果项不作 tab 停点 |
| 键盘 | `cmdk` 内建 ↑↓/Home/End/Enter/Esc；⌘K/Ctrl+K 由 AppShell 绑定 T-016 |
| 结果 | 每组最多 8，总 20；显示 `labels` 计数；空态 `labels.noResults`；匹配用 cmdk 默认评分 + `keywords` |
| 选择 | `onSelect(item)`，调用方决定导航 |
| 禁止 | 组件内 `useNavigate`；自写 activedescendant |

---

## 15. ChartFrame

```ts
type ChartFrameProps = {
  title: string; caption: string; summary: string
  children: ReactElement; legend?: ReactNode; loading?: boolean; empty?: boolean
  height?: number; threshold?: { value: number; label: string }
}
```

| 项 | 契约 |
|---|---|
| 结构 | `figure > figcaption` + 图形区；`summary` 为读屏文本摘要（必填） |
| 图表 | 页面传 recharts 子节点；组件只提供 chrome、尺寸、空/忙、图例 |
| 阈值 | `--threshold` 虚线 + 文本标注，不只靠颜色 |
| 空/忙 | 保持 `height`，避免 CLS |
| 禁止 | 组件内 fetch；双轴写死；无文本摘要 |

---

## 16. QRCodePanel

```ts
type QRCodePanelProps = {
  value: string; title: string; description?: string
  amount?: string; status?: 'pending' | 'paid' | 'expired'
  onRefresh?: () => void
}
```

| 项 | 契约 |
|---|---|
| 图形 | `qrcode.react`；`role=img` + `aria-label` 含标题与金额 |
| 备用 | 可复制链接与明文码；刷新按钮 |
| 状态 | pending/paid/expired 文案；paid 停止轮询由调用方 |
| 禁止 | 只给图无文本；二维码内藏未展示金额 |

---

## 17. FileDropZone

```ts
type FileDropZoneProps = {
  label: string; accept?: string; maxSizeMb?: number; multiple?: boolean
  onFiles: (files: File[]) => void; hint?: ReactNode; error?: ReactNode
  disabled?: boolean; id?: string
}
```

| 项 | 契约 |
|---|---|
| 触发 | 点击/Enter/Space 打开；拖放高亮；原生 input 隐藏并 `aria-label=label` |
| 校验 | 类型、大小、数量；错误用 `aria-describedby` |
| 列表 | 选中文件由调用方渲染；组件只回传 |
| 禁止 | 组件内上传；无键盘入口 |

---

## 18. DescriptionList

```ts
type DescriptionListProps = {
  items: Array<{ term: ReactNode; description: ReactNode; wide?: boolean }>
  columns?: 1 | 2 | 3
}
```

| 项 | 契约 |
|---|---|
| 结构 | `dl > div > dt + dd`；`wide` 跨列 |
| 密度 | 键列 96px；长值换行不截断 |
| 空值 | `—` 且 mono |
| 禁止 | 用表格排版 facts；dt/dd 顺序颠倒 |

---

## 19. SaveBar

```ts
type SaveBarProps = {
  visible: boolean; dirty: boolean; busy?: boolean; label: string
  onSave: () => void; onReset: () => void; message?: ReactNode
}
```

| 项 | 契约 |
|---|---|
| 结构 | 吸底条 + 未保存提示 + 重置/保存；`role=region aria-label={label}` |
| 位置 | sticky bottom 0，页面留 8px 补偿；移动端全宽 |
| 状态 | busy 禁点；dirty=false 时保存禁用 |
| 禁止 | 自动保存；覆盖页面底部内容不加补偿 |

---

## 20. CodeBlock

```ts
type CodeBlockProps = {
  code: string; language?: 'text' | 'json' | 'bash'
  title?: string; collapsible?: boolean; defaultOpen?: boolean; maxHeight?: number
}
```

| 项 | 契约 |
|---|---|
| 结构 | `figure > figcaption? + pre > code`；单色，不引运行时高亮 |
| 复制 | 按钮 + `labels.copy/copied`；失败降级 `execCommand` 并选中 |
| 折叠 | `collapsible` 时按钮 `aria-expanded` |
| 禁止 | 渲染不可信 HTML；长行不换行导致溢出 |

---

## 21. IpListEditor

```ts
type IpListEditorProps = {
  value: string[]; onChange: (next: string[]) => void
  max?: number; label: string; error?: ReactNode; disabled?: boolean
}
```

| 项 | 契约 |
|---|---|
| 行 | 自动编号 + 输入 + 删除；Enter 增行；粘贴按换行/逗号拆分 |
| 校验 | IPv4 与 CIDR；重复；上限 20/100；错误定位到行 |
| 键盘 | 删除行后聚焦相邻行；Tab 顺序=行序 |
| 禁止 | 静默丢弃非法行；一次只允许单条粘贴 |

---

## 22. Tooltip

```ts
type TooltipProps = {
  trigger: ReactElement; content: ReactNode; side?: 'top' | 'bottom' | 'start' | 'end'
  delay?: number; disabled?: boolean; open?: boolean; defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}
```

| 项 | 契约 |
|---|---|
| 层 | `hint`；`role=tooltip`，触发器 `aria-describedby` 指向面板 |
| 时机 | 悬停/聚焦 400ms 出现；Esc、移出、滚动、菜单或 Popover 打开即关 |
| 焦点 | 不进入面板；关闭后焦点不动 |
| 禁用 | 禁用触发器外包 wrapper，hover 仍出现 |
| 禁止 | 承载按钮/链接；移动端首屏关键信息只放 Tooltip |

---

## 23. Popover

```ts
type PopoverProps = {
  trigger: ReactElement; label: string; children: ReactNode
  side?: 'top' | 'bottom' | 'start' | 'end'; align?: 'start' | 'center' | 'end'
  sideOffset?: number; collisionPadding?: number; width?: 'auto' | 'anchor'
  modal?: boolean; disabled?: boolean; open?: boolean; defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}
```

| 项 | 契约 |
|---|---|
| 层 | `popover`；`role=dialog`，`label` 必填（缺失抛 `MissingLabel`） |
| 关闭 | Esc 只关最内一层并回焦；外部指针 reason=`pointer`；受控无回调时不关 |
| 焦点 | 默认不困焦点；`modal` 时 FocusScope 困住 |
| 宽度 | `anchor` 走 `--radix-popover-trigger-width`；限高只加在 `--scroll` 变体 |
| 禁止 | 无 label；嵌套超过 2 层；面板内再放整页级表单 |

---

## 24. Dropdown

```ts
type DropdownItem = {
  id: string; label: string; icon?: ReactNode; danger?: boolean
  disabled?: boolean; disabledReason?: string; visible?: boolean; keepOpen?: boolean
}
type DropdownProps = {
  trigger: ReactElement; items: DropdownItem[]; onSelect?: (item: DropdownItem) => void
  align?: 'start' | 'center' | 'end'; sideOffset?: number; collisionPadding?: number
  disabled?: boolean; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void
}
```

| 项 | 契约 |
|---|---|
| 层 | `menu`；`role=menu`，`modal=false` 默认（表格内不锁滚动） |
| 键盘 | ↓/点击打开；↑↓ Home End 跳过 disabled；Enter 一次并回焦；Esc 不触发选择 |
| 项 | `textValue` 供 typeahead；`aria-label` 保可访问名；`disabledReason` 进 `aria-describedby` |
| 危险项 | 首个危险项前自动分隔线；`danger` 只影响色，不改语义 |
| 禁止 | 菜单内再嵌套菜单；无 `textValue` 的纯图标项 |

---

## 25. Popconfirm

```ts
type PopconfirmProps = {
  trigger: ReactElement; title: string; description?: string
  confirmText?: string; cancelText?: string; tone?: 'default' | 'danger'
  onConfirm?: () => void | Promise<void>; busy?: boolean; disabled?: boolean
  side?: 'top' | 'bottom' | 'start' | 'end'; align?: 'start' | 'center' | 'end'
  open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void
}
```

| 项 | 契约 |
|---|---|
| 层 | `popover` + `role=alertdialog`，`aria-modal=false`，`aria-labelledby` 指向标题 |
| 焦点 | 打开聚焦取消；Tab/Shift+Tab 在操作区循环 |
| 结算 | 只调一次；成功走 `confirm` 路径关面板；失败保留并 `role=alert` |
| busy | 确认键 loading，外部不关，Esc 仍取消 |
| 禁止 | 超过两个操作；确认后不关面板；与 `confirm()` 各写一份结算逻辑 |

---

## 26. Progress

```ts
type ProgressProps = { value/max/label/tone/showValue }
```

| 项 | 契约 |
|---|---|
| 关键 | role=progressbar + aria-valuenow；danger/warning 只改条色 |

---

## 27. Loading

```ts
type LoadingProps = { label/size/inline }
```

| 项 | 契约 |
|---|---|
| 关键 | role=status；inline 只留读屏文案；无文案 spinner 不算完成 |

---

## 28. Divider

```ts
type DividerProps = { orientation/children/tone }
```

| 项 | 契约 |
|---|---|
| 关键 | role=separator；vertical 用 inline-block 1px；strong 用深线 |

---

## 29. Badge

```ts
type BadgeProps = { count/max/dot/tone/label }
```

| 项 | 契约 |
|---|---|
| 关键 | 纯展示不聚焦；超过 max 显示 max+；dot 只留 8px 点 |

---

## 30. Avatar

```ts
type AvatarProps = { name/src/size/tone }
```

| 项 | 契约 |
|---|---|
| 关键 | role=img + aria-label=name；缺图回落前两字 |

---

## 31. Timeline

```ts
type TimelineProps = { items/label }
```

| 项 | 契约 |
|---|---|
| 关键 | ol + aria-label；danger 红点；时间用 time 等宽 |

---

## 32. InputNumber

```ts
type InputNumberProps = { value/min/max/step/label }
```

| 项 | 契约 |
|---|---|
| 关键 | role=spinbutton；越界夹紧；端点禁用 |

---

## 33. Slider

```ts
type SliderProps = { value/min/max/step/label }
```

| 项 | 契约 |
|---|---|
| 关键 | 原生 range；键盘 ←→/Home/End；showValue 用 output |

---

## 34. Breadcrumb

```ts
type BreadcrumbProps = { items/label/separator }
```

| 项 | 契约 |
|---|---|
| 关键 | nav + ol；末项 aria-current=page；分隔 aria-hidden |

---

## 35. Steps

```ts
type StepsProps = { items/current/label/tone }
```

| 项 | 契约 |
|---|---|
| 关键 | ol；当前 aria-current=step；done 实心打勾；danger 只改当前 |

---

## 36. Menu

```ts
type MenuProps = { groups/selected/onSelect/label }
```

| 项 | 契约 |
|---|---|
| 关键 | nav + 分组标题；当前 aria-current=page；最多两级 |

---

## 37. Collapse

```ts
type CollapseProps = { items/defaultOpen/multiple/label }
```

| 项 | 契约 |
|---|---|
| 关键 | 触发器 aria-expanded/aria-controls；面板 role=region |

---

## 38. Watermark

```ts
type WatermarkProps = { text/children/opacity/gap }
```

| 项 | 契约 |
|---|---|
| 关键 | 平铺层 aria-hidden；内容层独立 stacking；不吃事件 |

---

## 39. Carousel

```ts
type CarouselProps = { slides/label/loop }
```

| 项 | 契约 |
|---|---|
| 关键 | aria-roledescription=carousel；非 loop 到头禁用；圆点带 label |

---

## 40. Drawer

```ts
type DrawerProps = { open/onOpenChange/title/side/size/busy/children/footer }
```

| 项 | 契约 |
|---|---|
| 关键 | role=dialog；层深 z；busy 遮罩不关 Esc 仍关 |

---

## 41. Tree

```ts
type TreeProps = { nodes/label/expanded/onExpandChange/selected/onSelect }
```

| 项 | 契约 |
|---|---|
| 关键 | role=tree/treeitem；父节点 aria-expanded；禁用不选 |

---

## 42. TreeSelect

```ts
type TreeSelectProps = { nodes/label/value/onValueChange }
```

| 项 | 契约 |
|---|---|
| 关键 | popover + tree；选择后关闭回焦；invalid 走 aria-invalid |

---

## 43. Cascader

```ts
type CascaderProps = { options/label/onChange }
```

| 项 | 契约 |
|---|---|
| 关键 | 多列推进；aria-selected 标已走路径；只有叶子提交 |

---

## 44. TimePicker

```ts
type TimePickerProps = { value/onChange/label/minuteStep }
```

| 项 | 契约 |
|---|---|
| 关键 | listbox；等宽时间；选中即关 |

---

## 45. DateTimePicker

```ts
type DateTimePickerProps = { value/onChange/label }
```

| 项 | 契约 |
|---|---|
| 关键 | 日历 + 时间行；缺日期不提交；各自焦点环 |
