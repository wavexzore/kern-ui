import type { Contract } from './registry'

// 契约按 slug 集中维护，registry 在导出时挂载。规范源：docs/todo/kern-ui-组件库与组件指南/07-组件API规范.md
const SPEC = 'docs/todo/kern-ui-组件库与组件指南/07-组件API规范.md'

export const contracts: Record<string, Contract> = {
  trigger: {
    spec: `${SPEC}#1-trigger`,
    states: [
      { id: 'default', selectors: ['.kern-trigger', '.kern-trigger[data-size=sm]', '.kern-trigger[data-size=lg]', '.kern-trigger[data-variant=primary]', '.kern-trigger[data-variant=default]', '.kern-trigger[data-variant=text]', '.kern-trigger[data-variant=danger]', '.kern-trigger[data-variant=danger][data-emphasis=solid]', '.kern-trigger[data-variant=chip]', '.kern-trigger[data-icon-only]'],
        tokens: ['--ink', '--accent', '--on-accent', '--card', '--line-strong', '--well', '--accent-soft', '--danger', '--signal', '--on-signal', '--size-control', '--size-control-sm', '--size-control-lg'],
        note: { zh: '基线：primary 黑底白字，default 白底描边，text 透明，danger 描边红字，chip 浅底', en: 'Baseline: primary solid ink, default outlined, text transparent, danger outlined red, chip soft fill' } },
      { id: 'hover', selectors: ['.kern-trigger[data-variant=primary]:hover', '.kern-trigger[data-variant=default]:hover', '.kern-trigger[data-variant=text]:hover'], tokens: ['--ink-2', '--accent-soft'],
        note: { zh: 'primary 压深；default/text 出现浅底', en: 'primary darkens; default/text gain a soft fill' } },
      { id: 'focus-visible', selectors: ['.kern-trigger:focus-visible'], tokens: ['--focus-ring'],
        note: { zh: '2px 焦点环 offset 2，仅键盘', en: '2px focus ring at offset 2, keyboard only' } },
      { id: 'active', selectors: [], tokens: ['--ink-2'], note: { zh: '沿用 hover 背景，不位移', en: 'Reuses hover background, no translation' } },
      { id: 'disabled', selectors: ['.kern-trigger:disabled'], tokens: [], note: { zh: 'opacity .38 + pointer-events:none；loading 期间同样禁用', en: 'opacity .38 + pointer-events:none; also disabled while loading' } },
      { id: 'loading', selectors: [], tokens: ['--font-md'], note: { zh: '左侧 spinner，宽度不跳，aria-busy=true', en: 'Leading spinner, width stable, aria-busy=true' } },
    ],
    tokens: ['--ink', '--ink-2', '--accent', '--accent-soft', '--on-accent', '--card', '--line-strong', '--well', '--danger', '--signal', '--on-signal', '--focus-ring', '--size-control', '--size-control-sm', '--size-control-lg', '--font-md', '--font-meta', '--font-body', '--sans', '--duration', '--ease'],
    forbidden: [
      { zh: '渐变、圆角、阴影', en: 'Gradients, radius, shadows' },
      { zh: '页面手拼 className="kern-trigger"', en: 'Hand-assembling className="kern-trigger" in pages' },
      { zh: '无 children 且无 aria-label', en: 'No children and no aria-label' }],
  },

  'form-field': {
    spec: `${SPEC}#2-formfield`,
    states: [
      { id: 'default', selectors: ['.kern-form-field', '.kern-form-field__label'], tokens: ['--font-meta', '--font-xs', '--font-body', '--ink-2'], note: { zh: 'label 12.5/600 次文色', en: 'Label at 12.5/600 in secondary ink' } },
      { id: 'invalid', selectors: ['.kern-form-field__error', '.kern-form-field__req'], tokens: ['--danger', '--signal'], note: { zh: '必填星号用 signal，错误行用 danger', en: 'Required asterisk uses signal; error line uses danger' } },
      { id: 'readonly', selectors: ['.kern-form-field__hint'], tokens: ['--ink-3'], note: { zh: 'hint 弱文字，有 error 时让位', en: 'Hint is tertiary and yields to error' } },
      { id: 'focus-visible', selectors: [], tokens: ['--focus-ring'], note: { zh: '焦点环由子控件承担，组件只负责注入 id 与 aria-*', en: 'The child control owns the ring; this wrapper only injects id and aria-*' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '禁用态由子控件表达，组件不自行变灰', en: 'Disabled shows on the child; the wrapper does not gray itself' } },
    ],
    tokens: ['--font-meta', '--font-xs', '--font-body', '--ink-2', '--ink-3', '--danger', '--signal', '--focus-ring'],
    forbidden: [
      { zh: '只渲染 label 不关联控件', en: 'Rendering a label without wiring it to the control' },
      { zh: '同时传 required 与 optional', en: 'Passing required and optional together' }],
  },

  'text-field': {
    spec: `${SPEC}#3-textfield--textarea--searchtextfield`,
    states: [
      { id: 'default', selectors: ['.kern-text-field', '.kern-text-field[data-size=sm]', '.kern-text-field[data-size=lg]', '.kern-text-field-wrap', '.kern-text-field-wrap__icon', '.kern-text-field-wrap__actions'], tokens: ['--size-control', '--size-control-sm', '--size-control-lg', '--line-strong', '--card', '--font-body', '--sans', '--ink', '--ink-3'], note: { zh: '34/28/40 高，1px line-strong 边，图标 10px 内缩', en: '34/28/40 height, 1px line-strong border, icons inset 10px' } },
      { id: 'focus-visible', selectors: ['.kern-text-field:focus-visible'], tokens: ['--focus-ring'], note: { zh: '2px 焦点环 offset 2', en: '2px focus ring at offset 2' } },
      { id: 'invalid', selectors: ['.kern-text-field[aria-invalid=true]'], tokens: ['--signal'], note: { zh: 'signal 边，错误文案由 FormField 出', en: 'signal border; FormField owns the message' } },
      { id: 'disabled', selectors: ['.kern-text-field:disabled'], tokens: ['--well'], note: { zh: 'well 底 + opacity .5', en: 'well fill + opacity .5' } },
    ],
    tokens: ['--size-control', '--size-control-sm', '--size-control-lg', '--line-strong', '--card', '--font-body', '--sans', '--ink', '--ink-3', '--focus-ring', '--signal', '--well'],
    forbidden: [
      { zh: '用 placeholder 代替 label', en: 'Using placeholder as the label' },
      { zh: '把校验逻辑写进组件', en: 'Embedding validation logic in the component' }],
  },

  'text-area': {
    spec: `${SPEC}#3-textfield--textarea--searchtextfield`,
    states: [
      { id: 'default', selectors: ['.kern-text-area'], tokens: ['--line-strong', '--card', '--font-body', '--sans', '--ink'], note: { zh: 'min 82 高，纵向 resize', en: 'min-height 82, vertical resize only' } },
      { id: 'focus-visible', selectors: ['.kern-text-area:focus-visible'], tokens: ['--focus-ring'], note: { zh: '2px 焦点环 offset 2', en: '2px focus ring at offset 2' } },
      { id: 'invalid', selectors: ['.kern-text-area[aria-invalid=true]'], tokens: ['--signal'], note: { zh: 'signal 边', en: 'signal border' } },
      { id: 'disabled', selectors: ['.kern-text-area:disabled'], tokens: ['--well'], note: { zh: 'well 底 + opacity .5', en: 'well fill + opacity .5' } },
    ],
    tokens: ['--line-strong', '--card', '--font-body', '--sans', '--ink', '--focus-ring', '--signal', '--well', '--size-control'],
    forbidden: [
      { zh: '横向 resize', en: 'Horizontal resize' },
      { zh: '用 textarea 做多行富文本', en: 'Using textarea for rich text' }],
  },

  'combo-box': {
    spec: `${SPEC}#41-combobox`,
    states: [
      { id: 'default', selectors: ['.kern-combo-box', '.kern-combo-box__trigger', '.kern-combo-box__trigger[data-size=sm]', '.kern-combo-box__trigger[data-size=lg]', '.kern-combo-box__actions', '.kern-combo-box__value'], tokens: ['--line-strong', '--card', '--font-body', '--sans', '--ink', '--size-control', '--size-control-sm', '--size-control-lg'], note: { zh: '触发器与 TextField 同尺寸同边', en: 'Trigger matches TextField size and border' } },
      { id: 'open', selectors: ['.kern-combo-box__content', '.kern-combo-box__item', '.kern-combo-box__item[data-highlighted]', '.kern-combo-box__item[data-disabled]'], tokens: ['--shadow-overlay', '--accent-soft'], note: { zh: 'portal 弹层 sideOffset 6，高亮行浅底', en: 'Portalled panel at sideOffset 6; highlighted row gets a soft fill' } },
      { id: 'focus-visible', selectors: ['.kern-combo-box__trigger:focus-visible', '.kern-combo-box__clear:focus-visible'], tokens: ['--focus-ring'], note: { zh: '触发器与清除键共享焦点环', en: 'Trigger and clear share the focus ring' } },
      { id: 'invalid', selectors: ['.kern-combo-box__trigger[aria-invalid=true]'], tokens: ['--signal'], note: { zh: 'signal 边', en: 'signal border' } },
      { id: 'disabled', selectors: ['.kern-combo-box__trigger:disabled'], tokens: ['--well'], note: { zh: 'well 底 + opacity .5', en: 'well fill + opacity .5' } },
      { id: 'empty', selectors: ['.kern-combo-box__trigger[data-placeholder=true]', '.kern-combo-box__value[data-placeholder=true]'], tokens: ['--ink-3'], note: { zh: '占位用 ink-3，不作 label', en: 'Placeholder uses ink-3 and never replaces a label' } },
    ],
    tokens: ['--line-strong', '--card', '--font-body', '--sans', '--ink', '--ink-3', '--size-control', '--size-control-sm', '--size-control-lg', '--shadow-overlay', '--accent-soft', '--focus-ring', '--signal', '--well'],
    forbidden: [
      { zh: '原生 select（除移动端降级）', en: 'Native select except mobile fallback' },
      { zh: '无 label 且无 aria-label', en: 'Neither a label nor an aria-label' }],
  },

  'multi-combo-box': {
    spec: `${SPEC}#42-multicombobox`,
    states: [
      { id: 'default', selectors: ['.kern-multi-combo-box', '.kern-multi-combo-box__tag', '.kern-multi-combo-box__arrow', '.kern-multi-combo-box__count'], tokens: ['--line-strong', '--card', '--accent-soft', '--font-meta', '--size-control'], note: { zh: '已选前 2 个 tag + +n 计数，tag 浅底', en: 'First two tags plus a +n count; tags on soft fill' } },
      { id: 'focus-visible', selectors: ['.kern-multi-combo-box__search:focus-visible'], tokens: ['--focus-ring'], note: { zh: '焦点落在弹层内搜索框', en: 'Focus lands in the in-panel search field' } },
      { id: 'empty', selectors: ['.kern-multi-combo-box__placeholder'], tokens: ['--ink-3'], note: { zh: '占位弱文字', en: 'Placeholder in tertiary ink' } },
      { id: 'disabled', selectors: ['.kern-multi-combo-box__tag button'], tokens: ['--line'], note: { zh: 'tag 删除键带分隔线，禁用时整体不可点', en: 'Tag remove key carries a divider; disabled blocks all interaction' } },
    ],
    tokens: ['--line-strong', '--line', '--card', '--accent-soft', '--font-meta', '--ink-3', '--size-control', '--focus-ring'],
    forbidden: [
      { zh: '用 li 套 button 破坏 option 语义', en: 'li wrapping button breaking option semantics' },
      { zh: '搜索框放在 trigger 上', en: 'Putting the search field on the trigger' }],
  },

  'async-combo-box': {
    spec: `${SPEC}#43-asynccombobox`,
    states: [
      { id: 'default', selectors: ['.kern-async-combo-box__input'], tokens: ['--line-strong', '--card', '--font-body', '--sans', '--ink', '--size-control'], note: { zh: '与 TextField 同规格，debounce 300 / minChars 1', en: 'Same metrics as TextField; debounce 300 / minChars 1' } },
      { id: 'focus-visible', selectors: ['.kern-async-combo-box__input:focus-visible'], tokens: ['--focus-ring'], note: { zh: '输入框焦点环', en: 'Focus ring on the input' } },
      { id: 'loading', selectors: [], tokens: ['--line'], note: { zh: '面板内骨架，不与空态同形', en: 'In-panel skeleton, distinct from the empty state' } },
      { id: 'invalid', selectors: [], tokens: ['--signal'], note: { zh: '失败不清空已选值，面板内 InlineAlert + 重试', en: 'Failure keeps the value; InlineAlert plus retry in the panel' } },
      { id: 'disabled', selectors: [], tokens: ['--well'], note: { zh: 'well 底', en: 'well fill' } },
    ],
    tokens: ['--line-strong', '--line', '--card', '--font-body', '--sans', '--ink', '--size-control', '--focus-ring', '--signal', '--well'],
    forbidden: [
      { zh: '组件内 import api 客户端', en: 'Importing an API client inside the component' },
      { zh: '竞态时不取消旧请求', en: 'Leaving stale requests alive during races' }],
  },

  'check-box': {
    spec: `${SPEC}#5-checkbox--radioitem--toggleswitch`,
    states: [
      { id: 'default', selectors: ['.kern-check-box', '.kern-check-box__box'], tokens: ['--line-strong', '--card', '--font-body'], note: { zh: '16px 方框，1px 边，点击 label 可切换', en: '16px box with 1px border; label click toggles' } },
      { id: 'checked', selectors: ['.kern-check-box__box[data-state=checked]', '.kern-check-box__box[data-state=indeterminate]'], tokens: ['--accent', '--on-accent'], note: { zh: '选中/半选黑底白勾，aria-checked=mixed', en: 'Checked/indeterminate solid ink with white glyph, aria-checked=mixed' } },
      { id: 'focus-visible', selectors: ['.kern-check-box:focus-visible'], tokens: ['--focus-ring'], note: { zh: '焦点环落在整行', en: 'Focus ring on the whole row' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '禁用不可切换，保持勾选可见', en: 'Disabled blocks toggling but keeps the glyph visible' } },
    ],
    tokens: ['--line-strong', '--card', '--font-body', '--accent', '--on-accent', '--focus-ring'],
    forbidden: [
      { zh: '用图标代替原生勾选语义', en: 'Icons instead of a real checked semantic' },
      { zh: '无 aria-label 的孤立复选框', en: 'Standalone checkbox without aria-label' }],
  },

  'radio-group': {
    spec: `${SPEC}#5-checkbox--radioitem--toggleswitch`,
    states: [
      { id: 'default', selectors: ['.kern-radio-group', '.kern-radio-group[data-orientation=vertical]'], tokens: [], note: { zh: '组内方向键，纵向排列为默认', en: 'Arrow keys within the group; vertical is the default' } },
      { id: 'checked', selectors: [], tokens: ['--accent'], note: { zh: '选中实心点，aria-checked 由 Radix 提供', en: 'Solid dot when checked; Radix supplies aria-checked' } },
      { id: 'focus-visible', selectors: [], tokens: ['--focus-ring'], note: { zh: 'roving tabindex，焦点环只落当前项', en: 'Roving tabindex; ring only on the active item' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '整组或单项禁用', en: 'Whole group or a single item disabled' } },
    ],
    tokens: ['--accent', '--focus-ring'],
    forbidden: [
      { zh: '脱离 FormField 单独使用', en: 'Use outside a FormField' },
      { zh: '横向与纵向混排', en: 'Mixing horizontal and vertical layout' }],
  },

  'toggle-switch': {
    spec: `${SPEC}#5-checkbox--radioitem--toggleswitch`,
    states: [
      { id: 'default', selectors: ['.kern-toggle-switch', '.kern-toggle-switch__thumb'], tokens: ['--line-strong', '--well', '--card', '--duration', '--ease'], note: { zh: 'well 轨道 + card 滑块，140ms 过渡', en: 'well track with card thumb, 140ms transition' } },
      { id: 'checked', selectors: ['.kern-toggle-switch[data-state=checked]', '.kern-toggle-switch[data-state=checked] .kern-toggle-switch__thumb'], tokens: ['--accent'], note: { zh: '选中轨道转黑，role=switch aria-checked', en: 'Checked track turns ink; role=switch aria-checked' } },
      { id: 'focus-visible', selectors: ['.kern-toggle-switch:focus-visible'], tokens: ['--focus-ring'], note: { zh: '焦点环，Space 切换', en: 'Focus ring; Space toggles' } },
      { id: 'loading', selectors: [], tokens: [], note: { zh: 'loading 时禁点但保持宽度', en: 'Loading blocks clicks while width stays fixed' } },
      { id: 'disabled', selectors: [], tokens: ['--line-strong'], note: { zh: '轨道回落灰边，不可切换', en: 'Track falls back to a gray border and stops toggling' } },
    ],
    tokens: ['--line-strong', '--well', '--card', '--accent', '--focus-ring', '--duration', '--ease'],
    forbidden: [
      { zh: '用 checkbox 冒充开关', en: 'A checkbox posing as a switch' },
      { zh: '即时保存时不回滚失败态', en: 'No rollback on save failure' }],
  },

  'status-tag': {
    spec: `${SPEC}#10-statustag--emptystate--skeleton--inlinealert`,
    states: [
      { id: 'default', selectors: ['.kern-status-tag', '.kern-status-tag[data-tone=strong]', '.kern-status-tag[data-tone=outline]', '.kern-status-tag[data-tone=danger]', '.kern-status-tag[data-tone=warn]', '.kern-status-tag[data-tone=info]'], tokens: ['--accent-soft', '--font-meta', '--ink', '--accent', '--on-accent', '--line-strong', '--danger', '--warning', '--info'],
        note: { zh: '静态标签：一律浅底，靠 tone 改字色与底', en: 'Static tag: always soft fill; tone only shifts ink and fill' } },
      { id: 'focus-visible', selectors: ['.kern-status-tag button:focus-visible'], tokens: ['--focus-ring'],
        note: { zh: '仅当带删除键时生效；标签本体不可聚焦', en: 'Only when a remove button is present; the tag itself is not focusable' } },
    ],
    tokens: ['--accent-soft', '--accent', '--on-accent', '--line-strong', '--danger', '--warning', '--info', '--ink', '--font-meta', '--focus-ring'],
    forbidden: [
      { zh: '渐变、圆角、阴影', en: 'Gradients, radius, shadows' },
      { zh: '把标签做成可点按钮（删除键除外）', en: 'Making the tag clickable (except the remove button)' },
      { zh: '页面手拼颜色代替 tone', en: 'Hand-assembled colors instead of tone' }],
  },

  'date-field': {
    spec: `${SPEC}#6-datefield`,
    states: [
      { id: 'default', selectors: ['.kern-date-field', '.kern-date-field__input', '.kern-date-field__tz'], tokens: ['--size-control', '--line-strong', '--card', '--font-body', '--mono', '--font-meta', '--ink-3'], note: { zh: '只读文本框 + 时区标签，允许手工输入 YYYY-MM-DD', en: 'Read-mostly input plus a time-zone chip; manual YYYY-MM-DD allowed' } },
      { id: 'focus-visible', selectors: ['.kern-date-field__input:focus-visible'], tokens: ['--focus-ring'], note: { zh: '输入框焦点环，日历方向键由 react-day-picker 管', en: 'Ring on the input; react-day-picker owns calendar arrows' } },
      { id: 'open', selectors: ['.kern-date-field__presets'], tokens: ['--font-meta'], note: { zh: '弹层内快捷区：今日/近 7/近 30/本月', en: 'Preset strip in the panel: today, last 7, last 30, this month' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '禁用时不可点开日历', en: 'Disabled blocks opening the calendar' } },
    ],
    tokens: ['--size-control', '--line-strong', '--card', '--font-body', '--mono', '--font-meta', '--ink-3', '--focus-ring'],
    forbidden: [
      { zh: '42 个日期全部成为 tab 停点', en: 'All 42 dates as tab stops' },
      { zh: '静默吞掉非法日期', en: 'Silently swallowing invalid dates' }],
  },

  'page-header': {
    spec: `${SPEC}#7-pageheader--toolbar--panel--metric`,
    states: [
      { id: 'default', selectors: ['.kern-page-header', '.kern-page-header__kicker', '.kern-page-header h1', '.kern-page-header h2', '.kern-page-header__desc', '.kern-page-header__actions'], tokens: ['--font-xs', '--ink-3', '--serif', '--font-h1', '--font-meta'], note: { zh: '标题衬线 35，kicker 9.5 大写；actions ≤2 且 primary ≤1', en: 'Serif 35 title with 9.5 uppercase kicker; actions ≤2 with ≤1 primary' } },
    ],
    tokens: ['--font-xs', '--ink-3', '--serif', '--font-h1', '--font-meta'],
    forbidden: [
      { zh: '列表页也用 h1 大标题', en: 'Using the h1 hero title on list pages' },
      { zh: 'actions 超过 2 个', en: 'More than two actions' }],
  },

  toolbar: {
    spec: `${SPEC}#7-pageheader--toolbar--panel--metric`,
    states: [
      { id: 'default', selectors: ['.kern-toolbar', '.kern-toolbar__spacer'], tokens: [], note: { zh: '固定顺序 search/filters/columns/refresh/actions，单行不换行', en: 'Fixed order search/filters/columns/refresh/actions, single row' } },
    ],
    tokens: [],
    forbidden: [
      { zh: '打乱固定顺序', en: 'Reordering the fixed sequence' },
      { zh: '移动端换行', en: 'Wrapping on mobile instead of scrolling' }],
  },

  panel: {
    spec: `${SPEC}#7-pageheader--toolbar--panel--metric`,
    states: [
      { id: 'default', selectors: ['.kern-panel', '.kern-panel__head', '.kern-panel__title', '.kern-panel__desc', '.kern-panel__body', '.kern-panel__foot'], tokens: ['--line', '--card', '--serif', '--font-panel', '--ink-3', '--font-meta'], note: { zh: '1px 边 + card 底，标题 18.5 衬线，无阴影零圆角', en: '1px border on card, 18.5 serif title, no shadow, zero radius' } },
    ],
    tokens: ['--line', '--card', '--serif', '--font-panel', '--ink-3', '--font-meta'],
    forbidden: [
      { zh: '加阴影或圆角', en: 'Adding shadow or radius' },
      { zh: '不生成 aria-labelledby', en: 'Skipping the aria-labelledby wiring' }],
  },

  metric: {
    spec: `${SPEC}#7-pageheader--toolbar--panel--metric`,
    states: [
      { id: 'default', selectors: ['.kern-metric', '.kern-metric__label', '.kern-metric__value', '.kern-metric__note', '.kern-metric__delta'], tokens: ['--line', '--card', '--font-meta', '--ink-3', '--mono', '--ink-2'], note: { zh: '数值 mono + tabular-nums，空值 —，delta 带方向 aria-label', en: 'Mono tabular figures; empty renders —; delta carries a direction aria-label' } },
    ],
    tokens: ['--line', '--card', '--font-meta', '--ink-3', '--mono', '--ink-2'],
    forbidden: [
      { zh: '数值不用 tabular-nums', en: 'Proportional figures for numbers' },
      { zh: 'delta 只靠颜色表达方向', en: 'Delta direction conveyed by color alone' }],
  },

  'record-table': {
    spec: `${SPEC}#8-recordtable`,
    states: [
      { id: 'default', selectors: ['.kern-record-table-wrap', '.kern-record-table', '.kern-record-table caption', '.kern-record-table th', '.kern-record-table td', '.kern-record-table thead th', '.kern-record-table tfoot td', '.kern-record-table th[aria-sort] button', '.kern-record-table__actions', '.kern-record-table thead .kern-record-table__actions', '.kern-record-table th.kern-record-table__check', '.kern-record-table td.kern-record-table__check'], tokens: ['--line', '--card', '--font-md', '--font-meta', '--size-row', '--size-head', '--well', '--ink-2', '--ink-3'], note: { zh: '行 52 / 表头 38，th 底 well，caption 默认 sr-only，操作列 sticky', en: 'Row 52 / head 38, th on well, sr-only caption, sticky action column' } },
      { id: 'hover', selectors: ['.kern-record-table tbody tr:hover'], tokens: ['--screen'], note: { zh: '悬停 screen 底；仅可点行有指针', en: 'Hover uses screen fill; pointer only on clickable rows' } },
      { id: 'focus-visible', selectors: ['.kern-record-table tbody tr:focus-visible'], tokens: ['--focus-ring'], note: { zh: '行级焦点环', en: 'Row-level focus ring' } },
      { id: 'checked', selectors: ['.kern-record-table tbody tr[data-selected=true]'], tokens: ['--row-selected'], note: { zh: '选中行 row-selected 底，跨页保留', en: 'Selected rows use row-selected and persist across pages' } },
      { id: 'empty', selectors: ['.kern-record-table__empty'], tokens: ['--ink-3'], note: { zh: '空态占一行 colSpan，忙时保留行高', en: 'Empty occupies one colSpan row; busy keeps row height' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '禁用行不可点，复选框独立禁用', en: 'Disabled rows are inert; checkboxes disable independently' } },
    ],
    tokens: ['--line', '--card', '--font-md', '--font-meta', '--size-row', '--size-head', '--well', '--ink-2', '--ink-3', '--screen', '--focus-ring', '--row-selected'],
    forbidden: [
      { zh: 'div grid 假表格', en: 'div grid fake tables' },
      { zh: '无 caption 的明细表', en: 'Detail tables without a caption' },
      { zh: '把分页写进组件', en: 'Baking pagination into the component' }],
  },

  pagination: {
    spec: `${SPEC}#9-pagination--bulkactionbar--rowactionmenu`,
    states: [
      { id: 'default', selectors: ['.kern-pagination', '.kern-pagination__btn', '.kern-pagination__info'], tokens: ['--line-strong', '--card', '--mono', '--ink-3', '--font-meta'], note: { zh: '页码窗口 7，页大小 10/20/50/100 默认 20', en: 'Seven-slot page window; sizes 10/20/50/100, default 20' } },
      { id: 'active', selectors: ['.kern-pagination__btn[aria-current=page]'], tokens: ['--accent', '--on-accent'], note: { zh: '当前页黑底白字 + aria-current=page', en: 'Current page solid ink with aria-current=page' } },
      { id: 'focus-visible', selectors: ['.kern-pagination__btn:focus-visible'], tokens: ['--focus-ring'], note: { zh: '页码键焦点环', en: 'Ring on page keys' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '首末页边界键禁用，钳制后只回调一次', en: 'Boundary keys disable; clamping fires one callback' } },
    ],
    tokens: ['--line-strong', '--card', '--mono', '--ink-3', '--font-meta', '--accent', '--on-accent', '--focus-ring'],
    forbidden: [
      { zh: '组件内取数', en: 'Fetching inside the component' },
      { zh: '缺 aria-label 的 nav', en: 'nav without aria-label' }],
  },

  'bulk-action-bar': {
    spec: `${SPEC}#9-pagination--bulkactionbar--rowactionmenu`,
    states: [
      { id: 'default', selectors: ['.kern-bulk-action-bar', '.kern-bulk-action-bar__count', '.kern-bulk-action-bar .kern-trigger', '.kern-bulk-action-bar .kern-trigger[data-variant=primary]'], tokens: ['--ink-strong', '--on-accent', '--shadow-overlay', '--mono', '--font-meta', '--on-accent-line', '--card', '--ink'], note: { zh: '吸底深色条，计数 mono，条内主按钮反转成白底黑字', en: 'Sticky dark bar, mono count, primary inverted to card on ink' } },
      { id: 'focus-visible', selectors: [], tokens: ['--focus-ring'], note: { zh: '焦点环由内部 Trigger 承担', en: 'Inner Triggers own the ring' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: 'count=0 时整条不渲染', en: 'Not rendered at count 0' } },
    ],
    tokens: ['--ink-strong', '--on-accent', '--on-accent-line', '--shadow-overlay', '--mono', '--font-meta', '--card', '--ink', '--focus-ring'],
    forbidden: [
      { zh: '底部对齐以外位置', en: 'Anchoring anywhere but the bottom' },
      { zh: '放 3 个以上动作', en: 'More than three actions' }],
  },

  'row-action-menu': {
    spec: `${SPEC}#9-pagination--bulkactionbar--rowactionmenu`,
    states: [
      { id: 'default', selectors: ['.kern-row-action-menu'], tokens: [], note: { zh: '≤2 动作直显，>2 收进“更多”；菜单复用 .kern-menu', en: '≤2 inline actions, >2 collapse into more; menu reuses .kern-menu' } },
      { id: 'focus-visible', selectors: [], tokens: ['--focus-ring'], note: { zh: '菜单项焦点环，role=menu 由 Radix 提供', en: 'Ring on menu items; Radix supplies role=menu' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: 'visible=false 的项不进菜单', en: 'Items with visible=false are omitted' } },
    ],
    tokens: ['--focus-ring'],
    forbidden: [
      { zh: '超过 2 个仍全部直显', en: 'Showing more than two inline' },
      { zh: '缺 labels.moreActions', en: 'Missing labels.moreActions' }],
  },

  'empty-state': {
    spec: `${SPEC}#10-statustag--emptystate--skeleton--inlinealert`,
    states: [
      { id: 'default', selectors: ['.kern-empty', '.kern-empty__icon', '.kern-empty__kind', '.kern-empty__title', '.kern-empty__desc', '.kern-empty__code'], tokens: ['--line-strong', '--ink-3', '--mono', '--font-meta', '--font-h1'], note: { zh: 'kind 六档，图标 34 框，动作 ≤1', en: 'Six kinds, 34px icon frame, ≤1 action' } },
    ],
    tokens: ['--line-strong', '--ink-3', '--mono', '--font-meta', '--font-h1'],
    forbidden: [
      { zh: '放两个以上动作', en: 'More than one action' },
      { zh: '空态与无结果共用一套文案', en: 'Sharing copy between empty and no-match' }],
  },

  skeleton: {
    spec: `${SPEC}#10-statustag--emptystate--skeleton--inlinealert`,
    states: [
      { id: 'default', selectors: ['.kern-skeleton'], tokens: ['--well', '--accent-soft'], note: { zh: 'well 底呼吸，aria-hidden，外层 aria-busy', en: 'well pulse, aria-hidden with an outer aria-busy' } },
      { id: 'loading', selectors: [], tokens: [], note: { zh: '不改变容器尺寸，避免 CLS', en: 'Never changes container size' } },
    ],
    tokens: ['--well', '--accent-soft'],
    forbidden: [
      { zh: '骨架与真实内容尺寸不一致', en: 'Skeleton size differing from real content' },
      { zh: '给骨架加独立文本', en: 'Adding text inside a skeleton' }],
  },

  'inline-alert': {
    spec: `${SPEC}#10-statustag--emptystate--skeleton--inlinealert`,
    states: [
      { id: 'default', selectors: ['.kern-inline-alert', '.kern-inline-alert__icon', '.kern-inline-alert__body', '.kern-inline-alert__title', '.kern-inline-alert__close'], tokens: ['--line-strong', '--card', '--font-md'], note: { zh: 'card 底 + 1px 边，标题 600', en: 'Card fill with 1px border, 600 title' } },
      { id: 'invalid', selectors: ['.kern-inline-alert[data-tone=error]', '.kern-inline-alert[data-tone=warn]'], tokens: ['--signal', '--warning'], note: { zh: 'error 用 signal 边与图标，role=alert', en: 'error uses signal border and icon, role=alert' } },
      { id: 'focus-visible', selectors: [], tokens: ['--focus-ring'], note: { zh: '关闭键焦点环', en: 'Ring on the close key' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '无 onClose 时不渲染关闭键', en: 'No close key without onClose' } },
    ],
    tokens: ['--line-strong', '--card', '--font-md', '--signal', '--warning', '--focus-ring'],
    forbidden: [
      { zh: '把 toast 与行内提示混用', en: 'Conflating toast and inline feedback' },
      { zh: 'error 不带 role=alert', en: 'error without role=alert' }],
  },

  modal: {
    spec: `${SPEC}#11-modal`,
    states: [
      { id: 'default', selectors: ['.kern-modal', '.kern-modal__head', '.kern-modal__kicker', '.kern-modal__title', '.kern-modal__desc', '.kern-modal__body', '.kern-modal__foot'], tokens: ['--card', '--shadow-overlay', '--line', '--font-xs', '--ink-3', '--serif', '--font-dialog', '--font-meta'], note: { zh: '560 宽，头/滚动体/固定脚三段，标题 22 衬线', en: '560 wide, fixed head / scrolling body / fixed foot, 22 serif title' } },
      { id: 'open', selectors: ['.kern-modal-overlay', '.kern-modal[data-size=lg]'], tokens: ['--scrim', '--duration', '--ease'], note: { zh: 'scrim 遮罩 + 淡入，lg 档 880 宽', en: 'Scrim overlay with fade-in, lg at 880 wide' } },
      { id: 'focus-visible', selectors: [], tokens: ['--focus-ring'], note: { zh: '打开聚焦首个控件，关闭还焦触发器', en: 'Focus first control on open and restore on close' } },
      { id: 'loading', selectors: [], tokens: [], note: { zh: 'busy 时遮罩不关，Esc 仍可关', en: 'busy blocks overlay close but keeps Esc' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '必填项缺失时主按钮禁用，不关闭弹层', en: 'Primary disables while required fields are missing; the dialog stays open' } },
    ],
    tokens: ['--card', '--shadow-overlay', '--line', '--font-xs', '--ink-3', '--serif', '--font-dialog', '--font-meta', '--scrim', '--duration', '--ease', '--focus-ring'],
    forbidden: [
      { zh: '自绘 backdrop', en: 'Hand-rolled backdrop' },
      { zh: '固定 id', en: 'Fixed ids' },
      { zh: '无 title', en: 'A modal without a title' }],
  },

  tooltip: {
    spec: `${SPEC}#22-tooltip`,
    states: [
      { id: 'default', selectors: ['.kern-tooltip'], tokens: ['--ink-strong', '--on-accent', '--font-meta', '--shadow-float'], note: { zh: '深色反白，5/8 内距，最大 280 宽', en: 'Inverse ink fill, 5/8 padding, 280 max width' } },
      { id: 'open', selectors: ['.kern-tooltip[data-state=open]', '.kern-tooltip[data-state=closed]'], tokens: ['--duration', '--ease'], note: { zh: '120ms 淡入上移，Esc/移出关闭', en: '120ms fade-up, Esc or pointer-out closes' } },
      { id: 'focus-visible', selectors: [], tokens: ['--focus-ring'], note: { zh: '焦点停留触发器，不进入面板', en: 'Focus stays on trigger, never enters the surface' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '禁用触发器外包 wrapper 仍可 hover', en: 'Disabled triggers get an outer wrapper so hover still works' } },
    ],
    tokens: ['--ink-strong', '--on-accent', '--font-meta', '--shadow-float', '--duration', '--ease', '--focus-ring'],
    forbidden: [{ zh: '富文本交互', en: 'Interactive rich content' }, { zh: '无描述的图标按钮', en: 'Icon buttons without a label' }],
  },

  popover: {
    spec: `${SPEC}#23-popover`,
    states: [
      { id: 'default', selectors: ['.kern-popover', '.kern-popover--trigger'], tokens: ['--card', '--line-strong', '--shadow-overlay'], note: { zh: '白底描边，anchor 档与触发器同宽', en: 'Card surface with strong border, anchor width matches the trigger' } },
      { id: 'open', selectors: ['.kern-popover[data-state=open]', '.kern-popover[data-state=closed]'], tokens: ['--duration', '--ease'], note: { zh: '120ms 进出场，Esc 只关一层', en: '120ms enter/exit, Esc closes one layer only' } },
      { id: 'focus-visible', selectors: [], tokens: ['--focus-ring'], note: { zh: 'modal 时焦点困在面板，关闭还焦', en: 'Modal traps focus and restores on close' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: 'label 必填，缺失抛 MissingLabel', en: 'label is required; a missing one throws MissingLabel' } },
    ],
    tokens: ['--card', '--line-strong', '--shadow-overlay', '--duration', '--ease', '--focus-ring'],
    forbidden: [{ zh: '无 label', en: 'Missing label' }, { zh: '嵌套超过 2 层浮层', en: 'More than two nested surfaces' }],
  },

  dropdown: {
    spec: `${SPEC}#24-dropdown`,
    states: [
      { id: 'default', selectors: ['.kern-menu', '.kern-menu__item', '.kern-menu__sep'], tokens: ['--card', '--line-strong', '--shadow-overlay', '--accent-soft', '--danger'], note: { zh: '150 最小宽，危险项红字，超过可用高内滚', en: '150 min width, danger in red, inner scroll past available height' } },
      { id: 'open', selectors: ['.kern-menu[data-state=open]', '.kern-menu[data-state=closed]'], tokens: ['--duration', '--ease'], note: { zh: '打开聚焦首项，Esc 不触发选择', en: 'Focuses the first item, Esc never selects' } },
      { id: 'focus-visible', selectors: ['.kern-menu__item[data-highlighted]'], tokens: ['--accent-soft'], note: { zh: '键盘高亮用浅底，不移动焦点外框', en: 'Keyboard highlight uses a soft fill, no external ring' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '禁用项跳过，disabledReason 进 describedby', en: 'Disabled items are skipped; disabledReason goes into describedby' } },
      { id: 'busy', selectors: [], tokens: [], note: { zh: 'keepOpen 项选择后菜单不关', en: 'keepOpen keeps the menu mounted after select' } },
    ],
    tokens: ['--card', '--line', '--line-strong', '--shadow-overlay', '--accent-soft', '--danger', '--duration', '--ease', '--font-body', '--font-xs', '--ink', '--ink-2', '--ink-3', '--accent', '--well'],
    forbidden: [{ zh: '菜单内再放菜单', en: 'Nested menus' }, { zh: '无 textValue 的 icon-only 项', en: 'Icon-only items without textValue' }],
  },

  popconfirm: {
    spec: `${SPEC}#25-popconfirm`,
    states: [
      { id: 'default', selectors: ['.kern-popconfirm', '.kern-popconfirm__title', '.kern-popconfirm__desc', '.kern-popconfirm__actions'], tokens: ['--card', '--line-strong', '--shadow-overlay', '--font-md', '--font-meta', '--ink-3'], note: { zh: '300 宽，标题 + 说明 + 右对齐操作', en: '300 wide, title + description + end-aligned actions' } },
      { id: 'invalid', selectors: ['.kern-popconfirm__error'], tokens: ['--danger'], note: { zh: '异步确认失败保留面板并 role=alert', en: 'Async failure keeps the panel and announces via role=alert' } },
      { id: 'focus-visible', selectors: [], tokens: ['--focus-ring'], note: { zh: '聚焦取消键，Tab 循环不出面板', en: 'Cancel is focused; Tab cycles inside the panel' } },
      { id: 'busy', selectors: [], tokens: [], note: { zh: 'busy 时确认键 loading，外部不关，Esc 仍取消', en: 'busy shows a loading confirm, outside clicks are ignored, Esc still cancels' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '打开聚焦取消，Tab 在操作区循环', en: 'Opening focuses cancel and Tab cycles inside the actions' } },
    ],
    tokens: ['--card', '--line-strong', '--shadow-overlay', '--font-md', '--font-meta', '--ink-3', '--danger', '--focus-ring'],
    forbidden: [{ zh: '多于两个操作', en: 'More than two actions' }, { zh: '确认后不关面板', en: 'Leaving the panel open after confirm' }],
  },

  progress: {
    spec: `${SPEC}#26-progress`,
    states: [
      { id: 'default', selectors: ['.kern-progress', '.kern-progress__head', '.kern-progress__track', '.kern-progress__bar', '.kern-progress__value'], tokens: ['--well', '--line', '--accent', '--font-meta', '--ink-2', '--ink-3'], note: { zh: '6px 细条，数值等宽', en: '6px track, tabular value' } },
      { id: 'invalid', selectors: ['.kern-progress[data-tone=danger] .kern-progress__bar'], tokens: ['--danger'], note: { zh: 'danger 红条，warning 黄条', en: 'danger fills red, warning fills amber' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '只读，无交互态', en: 'Read-only, no interaction states' } },
    ],
    tokens: ['--well', '--line', '--accent', '--danger', '--warning', '--font-meta', '--ink-2', '--ink-3', '--duration', '--ease'],
    forbidden: [{ zh: '无 aria-valuenow', en: 'Missing aria-valuenow' }],
  },

  loading: {
    spec: `${SPEC}#27-loading`,
    states: [
      { id: 'default', selectors: ['.kern-loading'], tokens: ['--font-meta', '--font-xs', '--font-body', '--ink-2'], note: { zh: 'spinner + 文案，role=status', en: 'Spinner plus label under role=status' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: 'inline 时文案只给读屏', en: 'inline hides the visible label from sight only' } },
    ],
    tokens: ['--font-meta', '--font-xs', '--font-body', '--ink-2'],
    forbidden: [{ zh: '无文案的 spinner', en: 'A spinner with no label' }],
  },

  divider: {
    spec: `${SPEC}#28-divider`,
    states: [
      { id: 'default', selectors: ['.kern-divider', '.kern-divider--vertical'], tokens: ['--line', '--font-xs', '--ink-3'], note: { zh: '1px 线，可带居中标签', en: '1px rule, optional centered label' } },
      { id: 'disabled', selectors: ['.kern-divider[data-tone=strong]'], tokens: ['--line-strong'], note: { zh: 'strong 用深线', en: 'strong uses the heavier line' } },
    ],
    tokens: ['--line', '--line-strong', '--font-xs', '--ink-3'],
    forbidden: [{ zh: '当间距用', en: 'Using it as spacing' }],
  },

  badge: {
    spec: `${SPEC}#29-badge`,
    states: [
      { id: 'default', selectors: ['.kern-badge', '.kern-badge__wrap', '.kern-badge__standalone'], tokens: ['--ink-strong', '--on-accent', '--font-xs', '--card'], note: { zh: '18 高胶囊，贴角 2px 白描边', en: '18-high pill with a 2px card ring when anchored' } },
      { id: 'invalid', selectors: ['.kern-badge[data-tone=danger]'], tokens: ['--danger'], note: { zh: 'danger 红底；dot 只留 8px 点', en: 'danger fills red; dot collapses to 8px' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '纯展示，不接收焦点', en: 'Display only, never focusable' } },
    ],
    tokens: ['--ink-strong', '--on-accent', '--font-xs', '--card', '--danger', '--accent'],
    forbidden: [{ zh: '超过 99 不封顶', en: 'Counts above 99 without a cap' }],
  },

  avatar: {
    spec: `${SPEC}#30-avatar`,
    states: [
      { id: 'default', selectors: ['.kern-avatar', '.kern-avatar__img'], tokens: ['--well', '--line', '--ink-2', '--font-meta'], note: { zh: '圆形，缺图回落首字母', en: 'Circle, falls back to initials' } },
      { id: 'disabled', selectors: ['.kern-avatar[data-tone=accent]'], tokens: ['--accent-soft', '--ink'], note: { zh: 'accent 底色强调自己', en: 'accent tint marks the current user' } },
    ],
    tokens: ['--well', '--line', '--ink-2', '--font-meta', '--font-xs', '--font-body', '--accent-soft', '--ink'],
    forbidden: [{ zh: '无 name 的图片头像', en: 'Image avatars without a name' }],
  },

  timeline: {
    spec: `${SPEC}#31-timeline`,
    states: [
      { id: 'default', selectors: ['.kern-timeline', '.kern-timeline__item', '.kern-timeline__dot', '.kern-timeline__title', '.kern-timeline__time', '.kern-timeline__desc'], tokens: ['--line', '--line-strong', '--card', '--font-md', '--font-xs', '--font-meta', '--ink-2', '--ink-3'], note: { zh: '竖线串点，时间等宽', en: 'Dots on a rail, tabular time' } },
      { id: 'invalid', selectors: ['.kern-timeline__item[data-tone=danger] .kern-timeline__dot'], tokens: ['--danger'], note: { zh: 'danger 红点标失败', en: 'danger marks failure in red' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '只读列表', en: 'Read-only list' } },
    ],
    tokens: ['--line', '--line-strong', '--card', '--font-md', '--font-xs', '--font-meta', '--ink-2', '--ink-3', '--ink-strong', '--danger'],
    forbidden: [{ zh: '倒序不标明', en: 'Reverse order without saying so' }],
  },

  'input-number': {
    spec: `${SPEC}#32-input-number`,
    states: [
      { id: 'default', selectors: ['.kern-input-number', '.kern-input-number__step', '.kern-input-number__input'], tokens: ['--line-strong', '--card', '--well', '--ink', '--accent-soft', '--font-body', '--sans', '--size-control', '--size-control-sm'], note: { zh: '三段式，数值居中等宽', en: 'Three-part control with centered tabular value' } },
      { id: 'focus-visible', selectors: ['.kern-input-number:focus-within'], tokens: ['--focus-ring'], note: { zh: '整组焦点环，子按钮也随组', en: 'The whole group rings on focus' } },
      { id: 'invalid', selectors: ['.kern-input-number__input'], tokens: ['--line'], note: { zh: 'invalid 交给 input aria-invalid', en: 'invalid rides on the input aria-invalid' } },
      { id: 'disabled', selectors: ['.kern-input-number[data-disabled]', '.kern-input-number__step:disabled'], tokens: [], note: { zh: '端点禁用并降透明度', en: 'Endpoints disable and dim' } },
    ],
    tokens: ['--line-strong', '--card', '--well', '--ink', '--accent-soft', '--font-body', '--sans', '--size-control', '--size-control-sm', '--focus-ring', '--line'],
    forbidden: [{ zh: '越界不夹紧', en: 'Leaving values unclamped' }],
  },

  slider: {
    spec: `${SPEC}#33-slider`,
    states: [
      { id: 'default', selectors: ['.kern-slider', '.kern-slider__input', '.kern-slider__value'], tokens: ['--well', '--line', '--accent', '--card', '--line-strong', '--font-meta', '--ink-2'], note: { zh: '4px 轨道，14 拇指带白描边', en: '4px track, 14 thumb with a card ring' } },
      { id: 'focus-visible', selectors: ['.kern-slider__input:focus-visible'], tokens: ['--focus-ring'], note: { zh: '键盘聚焦整条外环', en: 'Keyboard focus rings the whole control' } },
      { id: 'disabled', selectors: ['.kern-slider[data-disabled]'], tokens: [], note: { zh: '降透明度并禁拖', en: 'Dims and blocks dragging' } },
    ],
    tokens: ['--well', '--line', '--accent', '--card', '--line-strong', '--font-meta', '--ink-2', '--focus-ring'],
    forbidden: [{ zh: '无 step 的连续值', en: 'Continuous values without a step' }],
  },

  breadcrumb: {
    spec: `${SPEC}#34-breadcrumb`,
    states: [
      { id: 'default', selectors: ['.kern-breadcrumb__list', '.kern-breadcrumb__item', '.kern-breadcrumb__link', '.kern-breadcrumb__current', '.kern-breadcrumb__sep'], tokens: ['--font-meta', '--ink', '--ink-2', '--ink-3'], note: { zh: '末项 current 加粗，分隔只做视觉', en: 'Last item is current and bold; separators are visual only' } },
      { id: 'focus-visible', selectors: [], tokens: ['--focus-ring'], note: { zh: '链接走浏览器默认外框', en: 'Links keep the browser ring' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '无 href 的项不可点', en: 'Items without href are not clickable' } },
    ],
    tokens: ['--font-meta', '--ink', '--ink-2', '--ink-3', '--focus-ring'],
    forbidden: [{ zh: '超过 4 级不合并', en: 'More than four levels without collapsing' }],
  },

  steps: {
    spec: `${SPEC}#35-steps`,
    states: [
      { id: 'default', selectors: ['.kern-steps', '.kern-steps__item', '.kern-steps__index', '.kern-steps__body', '.kern-steps__title', '.kern-steps__desc'], tokens: ['--ink', '--ink-3', '--line-strong', '--font-xs', '--font-md', '--font-meta'], note: { zh: '序号圆点 + 标题说明，当前步黑底', en: 'Numbered dot plus title and description; current is solid' } },
      { id: 'invalid', selectors: ['.kern-steps[data-tone=danger] .kern-steps__item[data-state=current] .kern-steps__index'], tokens: ['--danger'], note: { zh: '失败流程当前步标红', en: 'Failure flows paint the current dot red' } },
      { id: 'disabled', selectors: ['.kern-steps__item[data-state=done] .kern-steps__index'], tokens: ['--accent', '--on-accent', '--ink-strong'], note: { zh: '完成步实心打勾', en: 'Done steps fill and tick' } },
    ],
    tokens: ['--ink', '--ink-3', '--line-strong', '--font-xs', '--font-md', '--font-meta', '--danger', '--accent', '--on-accent', '--ink-strong'],
    forbidden: [{ zh: '跳步不标注', en: 'Skipping a step without saying so' }],
  },

  menu: {
    spec: `${SPEC}#36-menu`,
    states: [
      { id: 'default', selectors: ['.kern-menu-nav', '.kern-menu-nav__title', '.kern-menu-nav__list', '.kern-menu-nav__item', '.kern-menu-nav__label', '.kern-menu-nav__badge'], tokens: ['--font-body', '--font-xs', '--ink', '--ink-2', '--ink-3', '--well'], note: { zh: '分组标题 + 行，当前项左侧 2px 强调', en: 'Group titles plus rows; current gets a 2px rail' } },
      { id: 'hover', selectors: ['.kern-menu-nav__item:hover'], tokens: ['--accent-soft'], note: { zh: 'hover 浅底', en: 'Hover uses a soft fill' } },
      { id: 'focus-visible', selectors: ['.kern-menu-nav__item[aria-current=page]'], tokens: ['--accent'], note: { zh: '当前项 accent 轨道', en: 'Current row carries the accent rail' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '无 href 且无 onSelect 时是纯文本', en: 'No href and no onSelect renders plain text' } },
    ],
    tokens: ['--font-body', '--font-xs', '--ink', '--ink-2', '--ink-3', '--well', '--accent-soft', '--accent'],
    forbidden: [{ zh: '两级以上嵌套', en: 'More than two nesting levels' }],
  },

  collapse: {
    spec: `${SPEC}#37-collapse`,
    states: [
      { id: 'default', selectors: ['.kern-collapse', '.kern-collapse__item', '.kern-collapse__head', '.kern-collapse__trigger', '.kern-collapse__icon', '.kern-collapse__panel'], tokens: ['--line', '--ink', '--ink-2', '--ink-3', '--font-md', '--font-body', '--sans'], note: { zh: '1px 分隔线，标题行整行可点', en: '1px dividers, the whole title row clicks' } },
      { id: 'hover', selectors: ['.kern-collapse__trigger:hover'], tokens: ['--accent-soft'], note: { zh: '标题行 hover 浅底', en: 'Hover tints the title row' } },
      { id: 'focus-visible', selectors: [], tokens: ['--focus-ring'], note: { zh: '触发器带 aria-expanded', en: 'The trigger carries aria-expanded' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '禁用在触发器中表达', en: 'Disabled shows on the trigger' } },
    ],
    tokens: ['--line', '--ink', '--ink-2', '--ink-3', '--font-md', '--font-body', '--sans', '--accent-soft', '--focus-ring'],
    forbidden: [{ zh: '收起后保留 DOM 占位', en: 'Keeping placeholder DOM after collapse' }],
  },

  watermark: {
    spec: `${SPEC}#38-watermark`,
    states: [
      { id: 'default', selectors: ['.kern-watermark', '.kern-watermark__layer', '.kern-watermark__body'], tokens: [], note: { zh: 'SVG 平铺层 aria-hidden，内容层独立堆叠', en: 'A tiled SVG layer marked aria-hidden under the content' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '只读，不接收事件', en: 'Read-only, never receives events' } },
    ],
    tokens: [],
    forbidden: [{ zh: '水印挡住内容点击', en: 'Blocking content clicks with the layer' }],
  },

  carousel: {
    spec: `${SPEC}#39-carousel`,
    states: [
      { id: 'default', selectors: ['.kern-carousel', '.kern-carousel__viewport', '.kern-carousel__controls', '.kern-carousel__dots', '.kern-carousel__dot'], tokens: ['--line', '--card', '--line-strong', '--ink-strong'], note: { zh: '视口 + 上一下一 + 圆点', en: 'Viewport with prev/next and dots' } },
      { id: 'focus-visible', selectors: ['.kern-carousel__dot[data-active]'], tokens: [], note: { zh: '当前圆点实心，按钮带 aria-label', en: 'The active dot fills; buttons carry labels' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '非 loop 到头禁用方向键', en: 'Without loop the end buttons disable' } },
    ],
    tokens: ['--line', '--card', '--line-strong', '--ink-strong'],
    forbidden: [{ zh: '自动轮播无暂停', en: 'Auto-play without pause' }],
  },

  drawer: {
    spec: `${SPEC}#40-drawer`,
    states: [
      { id: 'default', selectors: ['.kern-drawer', '.kern-drawer__head', '.kern-drawer__title', '.kern-drawer__desc', '.kern-drawer__body', '.kern-drawer__foot'], tokens: ['--card', '--shadow-overlay', '--line', '--font-panel', '--font-meta', '--ink-2'], note: { zh: '侧滑 420 宽，头/体/脚三段', en: '420 side sheet with head, body and foot' } },
      { id: 'open', selectors: ['.kern-drawer-overlay', '.kern-drawer[data-size=lg]'], tokens: ['--scrim'], note: { zh: 'scrim 遮罩，lg 640 宽', en: 'Scrim backdrop; lg is 640 wide' } },
      { id: 'focus-visible', selectors: [], tokens: ['--focus-ring'], note: { zh: '打开聚焦首控件，关闭还焦', en: 'Focus enters on open and restores on close' } },
      { id: 'loading', selectors: [], tokens: [], note: { zh: 'busy 时遮罩不关，Esc 仍关', en: 'busy blocks outside close but keeps Esc' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '标题必填，缺失报错', en: 'title is required and warns when missing' } },
    ],
    tokens: ['--card', '--shadow-overlay', '--line', '--font-panel', '--font-meta', '--ink-2', '--scrim', '--focus-ring'],
    forbidden: [{ zh: '自绘 backdrop', en: 'Hand-rolled backdrop' }],
  },

  tree: {
    spec: `${SPEC}#41-tree`,
    states: [
      { id: 'default', selectors: ['.kern-tree', '.kern-tree__list', '.kern-tree__node', '.kern-tree__row', '.kern-tree__toggle', '.kern-tree__label'], tokens: ['--font-body', '--ink', '--ink-3'], note: { zh: '缩进 14，展开键 20 宽', en: '14 indent, 20 toggle width' } },
      { id: 'hover', selectors: ['.kern-tree__label:hover'], tokens: ['--accent-soft'], note: { zh: '行 hover 浅底', en: 'Rows tint on hover' } },
      { id: 'focus-visible', selectors: ['.kern-tree__node[aria-selected=true]>.kern-tree__row .kern-tree__label'], tokens: ['--accent-soft'], note: { zh: '选中用浅底加粗', en: 'Selection is a bold soft fill' } },
      { id: 'disabled', selectors: ['.kern-tree__label:disabled'], tokens: [], note: { zh: '禁用节点弱化不可选', en: 'Disabled nodes dim and do not select' } },
    ],
    tokens: ['--font-body', '--ink', '--ink-3', '--accent-soft'],
    forbidden: [{ zh: '无 aria-expanded 的父节点', en: 'Parent nodes without aria-expanded' }],
  },

  'tree-select': {
    spec: `${SPEC}#42-tree-select`,
    states: [
      { id: 'default', selectors: [], tokens: ['--card', '--line-strong', '--shadow-overlay'], note: { zh: '触发器 + 树面板，anchor 同宽', en: 'Trigger plus tree panel at anchor width' } },
      { id: 'focus-visible', selectors: [], tokens: ['--focus-ring'], note: { zh: '选择后关面板并回焦', en: 'Select closes the panel and restores focus' } },
      { id: 'invalid', selectors: [], tokens: ['--danger'], note: { zh: 'invalid 走 aria-invalid', en: 'invalid rides on aria-invalid' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '禁用触发器不弹', en: 'Disabled triggers never open' } },
    ],
    tokens: ['--card', '--line-strong', '--shadow-overlay', '--focus-ring', '--danger'],
    forbidden: [{ zh: '无 label', en: 'Missing label' }],
  },

  cascader: {
    spec: `${SPEC}#43-cascader`,
    states: [
      { id: 'default', selectors: ['.kern-cascader__columns', '.kern-cascader__column', '.kern-cascader__option'], tokens: ['--line', '--ink'], note: { zh: '多列推进，末列选择才提交', en: 'Columns advance; only leaves commit' } },
      { id: 'hover', selectors: ['.kern-cascader__option:hover'], tokens: ['--accent-soft'], note: { zh: '列内 hover 与已走路径同浅底', en: 'Hover and the taken path share the soft fill' } },
      { id: 'focus-visible', selectors: ['.kern-cascader__option:hover', '.kern-cascader__option[aria-selected=true]'], tokens: [], note: { zh: 'aria-selected 标已走路径', en: 'aria-selected marks the taken path' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '禁用触发器不弹', en: 'Disabled triggers never open' } },
    ],
    tokens: ['--line', '--ink', '--accent-soft'],
    forbidden: [{ zh: '一次点击提交中间层', en: 'Committing intermediate levels' }],
  },

  'time-picker': {
    spec: `${SPEC}#44-time-picker`,
    states: [
      { id: 'default', selectors: ['.kern-time-picker__list', '.kern-time-picker__option'], tokens: ['--ink'], note: { zh: '等宽时间列表', en: 'Tabular time list' } },
      { id: 'hover', selectors: ['.kern-time-picker__option:hover'], tokens: ['--accent-soft'], note: { zh: 'hover 浅底', en: 'Hover uses a soft fill' } },
      { id: 'active', selectors: ['.kern-time-picker__option[data-selected]'], tokens: [], note: { zh: '选中加粗，选择后关闭', en: 'Selected bolds and closes on pick' } },
      { id: 'focus-visible', selectors: [], tokens: ['--focus-ring'], note: { zh: '选项默认带按钮焦点', en: 'Options keep the button focus ring' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '禁用触发器不弹', en: 'Disabled triggers never open' } },
    ],
    tokens: ['--ink', '--accent-soft', '--focus-ring'],
    forbidden: [{ zh: '允许输入的半成品时间', en: 'Half-typed times' }],
  },

  'date-time-picker': {
    spec: `${SPEC}#45-date-time-picker`,
    states: [
      { id: 'default', selectors: ['.kern-date-time-picker', '.kern-date-time-picker__time'], tokens: ['--font-meta', '--ink-2'], note: { zh: '上方日历，下方时间行', en: 'Calendar above, time row below' } },
      { id: 'focus-visible', selectors: [], tokens: ['--focus-ring'], note: { zh: '日历与时间各自有焦点环', en: 'Calendar and time each keep a focus ring' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '禁用触发器不弹', en: 'Disabled triggers never open' } },
    ],
    tokens: ['--font-meta', '--ink-2', '--focus-ring'],
    forbidden: [{ zh: '只有时间没有日期就提交', en: 'Committing a time without a date' }],
  },

  toast: {
    spec: `${SPEC}#12-toast`,
    states: [
      { id: 'default', selectors: ['.kern-toast-region', '.kern-toast', '.kern-toast__msg', '.kern-toast button'], tokens: ['--ink-strong', '--on-accent', '--shadow-overlay', '--font-md'], note: { zh: '顶部居中 20，深色条，最多 3 条', en: 'Top-center 20, dark bar, three at most' } },
      { id: 'invalid', selectors: ['.kern-toast[data-type=error]'], tokens: ['--signal'], note: { zh: 'error 用 signal 底 + role=alert', en: 'error uses signal fill and role=alert' } },
      { id: 'focus-visible', selectors: [], tokens: ['--focus-ring'], note: { zh: 'hover/focus-within 暂停计时', en: 'hover/focus-within pauses the timer' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: 'Provider 缺失时 warn 且不抛错', en: 'Missing provider warns instead of throwing' } },
    ],
    tokens: ['--ink-strong', '--on-accent', '--shadow-overlay', '--font-md', '--signal', '--focus-ring', '--z-toast'],
    forbidden: [
      { zh: '底部 toast', en: 'Bottom-positioned toasts' },
      { zh: '没有关闭键', en: 'No close key' },
      { zh: '用 toast 当表单错误的唯一反馈', en: 'Toast as the only validation feedback' }],
  },

  'tab-set': {
    spec: `${SPEC}#13-tabset`,
    states: [
      { id: 'default', selectors: ['.kern-tab-set__list', '.kern-tab-set__tab'], tokens: ['--line', '--font-body', '--sans', '--ink-3', '--font-meta'], note: { zh: '下划线变体，非激活 tab 用 ink-3', en: 'Underline variant; inactive tabs use ink-3' } },
      { id: 'active', selectors: ['.kern-tab-set__tab[data-state=active]', '.kern-tab-set__list[data-variant=segmented]', '.kern-tab-set__list[data-variant=segmented] .kern-tab-set__tab', '.kern-tab-set__list[data-variant=segmented] .kern-tab-set__tab[data-state=active]'], tokens: ['--ink', '--accent', '--line-strong', '--on-accent'], note: { zh: '激活 tab 转 ink；segmented 变体黑底白字', en: 'Active tab turns ink; segmented variant inverts to ink on accent' } },
      { id: 'focus-visible', selectors: ['.kern-tab-set__tab:focus-visible'], tokens: ['--focus-ring'], note: { zh: 'roving tabindex，←→/Home/End 切换', en: 'Roving tabindex; ←→/Home/End move' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '禁用 tab 不参与 roving', en: 'Disabled tabs leave the roving order' } },
    ],
    tokens: ['--line', '--line-strong', '--font-body', '--sans', '--ink-3', '--ink', '--accent', '--on-accent', '--font-meta', '--focus-ring'],
    forbidden: [
      { zh: '手写 role=tab', en: 'Hand-written role=tab' },
      { zh: '缺方向键', en: 'Missing arrow keys' }],
  },

  'command-palette': {
    spec: `${SPEC}#14-commandpalette`,
    states: [
      { id: 'default', selectors: ['.kern-palette', '.kern-palette__input', '.kern-palette__list', '.kern-palette__group', '.kern-palette__item', '.kern-palette__foot'], tokens: ['--card', '--shadow-overlay', '--line-strong', '--line', '--font-body', '--sans', '--font-xs', '--ink-3', '--font-meta'], note: { zh: 'Modal 外壳 + 组合框语义，结果项不作 tab 停点', en: 'Modal shell with combobox semantics; results are not tab stops' } },
      { id: 'active', selectors: ['.kern-palette__item[data-selected=true]'], tokens: ['--accent-soft'], note: { zh: '键盘高亮项浅底，aria-activedescendant 指向它', en: 'Keyboard-highlighted row gets soft fill via aria-activedescendant' } },
      { id: 'focus-visible', selectors: ['.kern-palette__input:focus-visible'], tokens: ['--focus-ring'], note: { zh: '焦点恒在输入框', en: 'Focus stays in the input' } },
      { id: 'loading', selectors: [], tokens: [], note: { zh: 'loading 时结果区骨架', en: 'Skeleton in the results area while loading' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '无结果时 Enter 不下发选择', en: 'Enter selects nothing when there are no results' } },
    ],
    tokens: ['--card', '--shadow-overlay', '--line-strong', '--line', '--font-body', '--sans', '--font-xs', '--ink-3', '--font-meta', '--accent-soft', '--focus-ring'],
    forbidden: [
      { zh: '组件内 useNavigate', en: 'useNavigate inside the component' },
      { zh: '自写 activedescendant', en: 'Hand-written activedescendant' }],
  },

  'chart-frame': {
    spec: `${SPEC}#15-chartframe`,
    states: [
      { id: 'default', selectors: ['.kern-chart', '.kern-chart__head', '.kern-chart__title', '.kern-chart__body', '.kern-chart__summary'], tokens: ['--line', '--card', '--font-meta'], note: { zh: 'figure + figcaption，summary 为必填读屏摘要', en: 'figure + figcaption; summary is required screen-reader text' } },
      { id: 'invalid', selectors: ['.kern-chart__threshold'], tokens: ['--ink-3'], note: { zh: '阈值虚线 + 文本标注，不只靠颜色', en: 'Threshold dashed line plus text label, not color alone' } },
      { id: 'loading', selectors: [], tokens: [], note: { zh: '空/忙都保持 height，避免 CLS', en: 'Empty and busy keep height to avoid CLS' } },
    ],
    tokens: ['--line', '--card', '--font-meta', '--ink-3'],
    forbidden: [
      { zh: '组件内 fetch', en: 'Fetching inside the component' },
      { zh: '写死双轴', en: 'Hard-coded dual axes' },
      { zh: '无文本摘要', en: 'No textual summary' }],
  },

  'qr-code-panel': {
    spec: `${SPEC}#16-qrcodepanel`,
    states: [
      { id: 'default', selectors: ['.kern-qr', '.kern-qr__code', '.kern-qr__body', '.kern-qr__amount', '.kern-qr__value'], tokens: ['--line', '--card', '--mono', '--font-meta', '--focus-ring'], note: { zh: 'role=img + aria-label 含标题与金额，二维码旁给明文', en: 'role=img with title and amount in the label; plain text beside the code' } },
      { id: 'loading', selectors: [], tokens: [], note: { zh: 'pending 状态等待轮询，由调用方停 paid', en: 'pending waits on polling; paid stops it from the caller' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: 'expired 状态禁用复制', en: 'expired disables copying' } },
      { id: 'focus-visible', selectors: [], tokens: ['--focus-ring'], note: { zh: '复制与刷新键焦点环', en: 'Ring on copy and refresh keys' } },
    ],
    tokens: ['--line', '--card', '--mono', '--font-meta', '--focus-ring'],
    forbidden: [
      { zh: '只给图不给文本', en: 'Image only, no text' },
      { zh: '二维码内藏未展示的金额', en: 'Amount hidden inside the code' }],
  },

  'file-drop-zone': {
    spec: `${SPEC}#17-filedropzone`,
    states: [
      { id: 'default', selectors: ['.kern-file-drop-zone', '.kern-file-drop-zone__label', '.kern-file-drop-zone input'], tokens: ['--line-strong', '--card', '--accent'], note: { zh: '虚线区 + 隐藏 input，点击/Enter/Space 打开', en: 'Dashed zone with a hidden input; click/Enter/Space opens' } },
      { id: 'hover', selectors: ['.kern-file-drop-zone[data-dragging=true]'], tokens: ['--accent-soft'], note: { zh: '拖入时浅底高亮', en: 'Drag-over highlights with a soft fill' } },
      { id: 'focus-visible', selectors: [], tokens: ['--focus-ring'], note: { zh: '焦点环落在区域内', en: 'Ring on the zone' } },
      { id: 'invalid', selectors: [], tokens: ['--signal'], note: { zh: '类型/大小/数量错误挂 aria-describedby', en: 'Type/size/count errors attach via aria-describedby' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '禁用时不可点击与拖放', en: 'Disabled blocks click and drop' } },
    ],
    tokens: ['--line-strong', '--card', '--accent', '--accent-soft', '--focus-ring', '--signal'],
    forbidden: [
      { zh: '组件内上传', en: 'Uploading inside the component' },
      { zh: '无键盘入口', en: 'No keyboard entry point' }],
  },

  'description-list': {
    spec: `${SPEC}#18-descriptionlist`,
    states: [
      { id: 'default', selectors: ['.kern-dl', '.kern-dl[data-cols="2"]', '.kern-dl[data-cols="3"]', '.kern-dl__row', '.kern-dl__row[data-wide=true]', '.kern-dl dt', '.kern-dl dd'], tokens: ['--font-md'], note: { zh: 'dl > div > dt+dd，键列 96，wide 跨列', en: 'dl > div > dt+dd, 96 term column, wide spans' } },
      { id: 'empty', selectors: ['.kern-dl dd.kern-dl__empty'], tokens: ['--mono', '--ink-3'], note: { zh: '空值 — 且 mono', en: 'Empty renders — in mono' } },
    ],
    tokens: ['--font-md', '--mono', '--ink-3'],
    forbidden: [
      { zh: '用表格排 facts', en: 'Tables for facts' },
      { zh: 'dt/dd 顺序颠倒', en: 'Swapped dt/dd order' }],
  },

  'save-bar': {
    spec: `${SPEC}#19-savebar`,
    states: [
      { id: 'default', selectors: ['.kern-savebar', '.kern-savebar__msg'], tokens: ['--card', '--line-strong', '--shadow-savebar', '--font-meta', '--focus-ring'], note: { zh: '吸底条 + 未保存提示，role=region', en: 'Sticky bar with a dirty hint, role=region' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: 'dirty=false 时保存禁用', en: 'Save disables at dirty=false' } },
      { id: 'loading', selectors: [], tokens: [], note: { zh: 'busy 时两键都禁点', en: 'busy disables both keys' } },
      { id: 'focus-visible', selectors: [], tokens: ['--focus-ring'], note: { zh: '重置与保存键焦点环', en: 'Ring on reset and save keys' } },
    ],
    tokens: ['--card', '--line-strong', '--shadow-savebar', '--font-meta', '--focus-ring'],
    forbidden: [
      { zh: '自动保存', en: 'Auto-save' },
      { zh: '覆盖底部内容不留补偿', en: 'Covering page bottom without compensation' }],
  },

  'code-block': {
    spec: `${SPEC}#20-codeblock`,
    states: [
      { id: 'default', selectors: ['.kern-code', '.kern-code figcaption', '.kern-code pre'], tokens: ['--line', '--card', '--font-meta', '--ink-3', '--mono'], note: { zh: 'figure > figcaption? + pre > code，单色不引运行时高亮', en: 'figure > figcaption? + pre > code, monochrome, no runtime highlight' } },
      { id: 'open', selectors: [], tokens: [], note: { zh: 'collapsible 时按钮带 aria-expanded', en: 'Collapsed mode exposes aria-expanded' } },
      { id: 'focus-visible', selectors: [], tokens: ['--focus-ring'], note: { zh: '复制键焦点环', en: 'Ring on the copy key' } },
      { id: 'disabled', selectors: [], tokens: [], note: { zh: '无复制权限时复制键禁用', en: 'Copy disables when clipboard access is denied' } },
    ],
    tokens: ['--line', '--card', '--font-meta', '--ink-3', '--mono', '--focus-ring'],
    forbidden: [
      { zh: '渲染不可信 HTML', en: 'Rendering untrusted HTML' },
      { zh: '长行溢出', en: 'Overflowing long lines' }],
  },

  'ip-list-editor': {
    spec: `${SPEC}#21-iplisteditor`,
    states: [
      { id: 'default', selectors: ['.kern-ip', '.kern-ip__head', '.kern-ip__title', '.kern-ip__meta', '.kern-ip__count', '.kern-ip__list', '.kern-ip__row', '.kern-ip__row+.kern-ip__row', '.kern-ip__n', '.kern-ip__input', '.kern-ip__input::placeholder', '.kern-ip__foot'], tokens: ['--line', '--card', '--font-md', '--well', '--font-meta', '--ink', '--mono', '--font-2xs', '--ink-3', '--font-xs', '--screen'], note: { zh: '自动编号行 + 输入 + 删除，行 52', en: 'Auto-numbered rows with input and delete, row 52' } },
      { id: 'hover', selectors: ['.kern-ip__row:hover', '.kern-ip__input:hover:not(:disabled)', '.kern-ip__row:hover .kern-trigger'], tokens: ['--ink-3'], note: { zh: '悬停显删除键', en: 'Hover reveals the delete key' } },
      { id: 'focus-visible', selectors: ['.kern-ip__row:focus-within', '.kern-ip__input:focus-visible', '.kern-ip__row:focus-within .kern-trigger'], tokens: ['--focus-ring'], note: { zh: 'focus-within 也显删除键，删除后聚焦相邻行', en: 'focus-within also reveals delete; focus moves to the neighbor after removal' } },
      { id: 'invalid', selectors: ['.kern-ip__row[data-invalid=true]', '.kern-ip__row[data-invalid=true] .kern-ip__n', '.kern-ip__row[data-invalid=true] .kern-ip__input', '.kern-ip__alert', '.kern-ip__alert svg'], tokens: ['--signal'], note: { zh: '重复/非法 IPv4 或 CIDR 定位到行', en: 'Duplicate or invalid IPv4/CIDR pins to the row' } },
      { id: 'disabled', selectors: ['.kern-ip__row .kern-trigger', '.kern-ip__input:disabled', '.kern-ip[data-disabled=true] .kern-ip__head', '.kern-ip[data-disabled=true] .kern-ip__foot'], tokens: ['--ink-2'], note: { zh: '整体禁用时头部与底部一同降级', en: 'Disabling dims head and foot together' } },
      { id: 'loading', selectors: ['.kern-ip__count[data-full=true]'], tokens: [], note: { zh: '超上限时计数转满态', en: 'Count turns full at the cap' } },
    ],
    tokens: ['--line', '--card', '--font-md', '--well', '--font-meta', '--ink', '--mono', '--font-2xs', '--ink-3', '--font-xs', '--screen', '--signal', '--focus-ring', '--ink-2'],
    forbidden: [
      { zh: '静默丢弃非法行', en: 'Silently dropping invalid rows' },
      { zh: '一次只允许单条粘贴', en: 'Single-line paste only' }],
  },
}
