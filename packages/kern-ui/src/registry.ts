export type ComponentStatus = 'draft' | 'stable' | 'deprecated'
export type TokenRef = `--${string}`
export type StateId = 'default' | 'hover' | 'focus-visible' | 'active' | 'disabled' | 'loading' | 'invalid' | 'readonly' | 'open' | 'checked' | 'empty'
export type StateContract = {
  id: StateId
  selectors: string[]            // 必须能在 kern.css 里原文命中；无样式差异时可空
  tokens: TokenRef[]
  note: { zh: string; en: string }
}
export type Contract = {
  spec: string                   // 对应 07-组件API规范 的小节路径
  states: StateContract[]
  tokens: TokenRef[]             // 该组件允许消费的 token 全集
  forbidden: Array<{ zh: string; en: string }>
}
export type ComponentEntry = {
  slug: string; name: { zh: string; en: string }; kind: 'component' | 'pattern'
  file: string; category: 'action'|'form'|'layout'|'data'|'feedback'|'overlay'|'navigation'
  interactive: boolean; status: ComponentStatus; since: string; demos: string[]
  a11y: { role: string; keyboard: string[]; labels: string[] }
  api: { props: Array<{ name: string; type: string; description: { zh: string; en: string } }>; events: unknown[]; slots: unknown[]; methods: unknown[] }
  contract?: Contract
}
import { api as api_trigger } from './api/trigger.api'
import { api as api_form_field } from './api/form-field.api'
import { api as api_text_field } from './api/text-field.api'
import { api as api_text_area } from './api/text-area.api'
import { api as api_combo_box } from './api/combo-box.api'
import { api as api_multi_combo_box } from './api/multi-combo-box.api'
import { api as api_async_combo_box } from './api/async-combo-box.api'
import { api as api_check_box } from './api/check-box.api'
import { api as api_radio_group } from './api/radio-group.api'
import { api as api_toggle_switch } from './api/toggle-switch.api'
import { api as api_date_field } from './api/date-field.api'
import { api as api_page_header } from './api/page-header.api'
import { api as api_toolbar } from './api/toolbar.api'
import { api as api_panel } from './api/panel.api'
import { api as api_metric } from './api/metric.api'
import { api as api_record_table } from './api/record-table.api'
import { api as api_pagination } from './api/pagination.api'
import { api as api_bulk_action_bar } from './api/bulk-action-bar.api'
import { api as api_row_action_menu } from './api/row-action-menu.api'
import { api as api_status_tag } from './api/status-tag.api'
import { api as api_empty_state } from './api/empty-state.api'
import { api as api_skeleton } from './api/skeleton.api'
import { api as api_inline_alert } from './api/inline-alert.api'
import { api as api_modal } from './api/modal.api'
import { api as api_toast } from './api/toast.api'
import { api as api_tab_set } from './api/tab-set.api'
import { api as api_command_palette } from './api/command-palette.api'
import { api as api_chart_frame } from './api/chart-frame.api'
import { api as api_qr_code_panel } from './api/qr-code-panel.api'
import { api as api_file_drop_zone } from './api/file-drop-zone.api'
import { api as api_description_list } from './api/description-list.api'
import { api as api_save_bar } from './api/save-bar.api'
import { api as api_code_block } from './api/code-block.api'
import { api as api_ip_list_editor } from './api/ip-list-editor.api'

export const registry: ComponentEntry[] = [
  {
    slug: 'trigger', name: { zh: '触发按钮', en: 'Trigger' }, kind: 'component',
    file: 'src/components/trigger.tsx', category: 'action', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'button', keyboard: ["Enter", "Space"], labels: ["可访问名"] },
    api: api_trigger,
    contract: {
      spec: 'docs/todo/kern-ui-组件库与组件指南/07-组件API规范.md#1-trigger',
      states: [
        { id: 'default', selectors: ['.kern-trigger'], tokens: ['--ink', '--accent', '--on-accent', '--card', '--line-strong', '--well', '--accent-soft', '--danger', '--signal', '--on-signal', '--size-control', '--size-control-sm', '--size-control-lg'],
          note: { zh: '基线：primary 黑底白字，default 白底描边，text 透明，danger 描边红字，chip 浅底', en: 'Baseline: primary solid ink, default outlined, text transparent, danger outlined red, chip soft fill' } },
        { id: 'hover', selectors: ['.kern-trigger[data-variant=primary]:hover', '.kern-trigger[data-variant=default]:hover', '.kern-trigger[data-variant=text]:hover'],
          tokens: ['--ink-2', '--accent-soft'],
          note: { zh: 'primary 压深；default/text 出现浅底', en: 'primary darkens; default/text gain a soft fill' } },
        { id: 'focus-visible', selectors: ['.kern-trigger:focus-visible'], tokens: ['--focus-ring'],
          note: { zh: '2px 焦点环 offset 2，仅键盘', en: '2px focus ring at offset 2, keyboard only' } },
        { id: 'active', selectors: [], tokens: ['--ink-2'],
          note: { zh: '沿用 hover 背景，不位移', en: 'Reuses hover background, no translation' } },
        { id: 'disabled', selectors: ['.kern-trigger:disabled'], tokens: [],
          note: { zh: 'opacity .38 + pointer-events:none；loading 期间同样禁用', en: 'opacity .38 + pointer-events:none; also disabled while loading' } },
        { id: 'loading', selectors: [], tokens: ['--font-md'],
          note: { zh: '左侧 spinner，宽度不跳，aria-busy=true', en: 'Leading spinner, width stable, aria-busy=true' } },
      ],
      tokens: ['--ink', '--ink-2', '--accent', '--accent-soft', '--on-accent', '--card', '--line-strong', '--well', '--danger', '--signal', '--on-signal', '--focus-ring', '--size-control', '--size-control-sm', '--size-control-lg', '--font-md', '--font-meta', '--font-body', '--sans', '--duration', '--ease'],
      forbidden: [
        { zh: '渐变、圆角、阴影', en: 'Gradients, radius, shadows' },
        { zh: '页面手拼 className="kern-trigger"', en: 'Hand-assembling className="kern-trigger" in pages' },
        { zh: '无 children 且无 aria-label', en: 'No children and no aria-label' },
      ],
    },
  },
  {
    slug: 'form-field', name: { zh: '表单字段', en: 'Form field' }, kind: 'component',
    file: 'src/components/form-field.tsx', category: 'form', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'group', keyboard: ["Tab"], labels: ["label"] },
    api: api_form_field,
  },
  {
    slug: 'text-field', name: { zh: '文本字段', en: 'Text field' }, kind: 'component',
    file: 'src/components/text-field.tsx', category: 'form', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'textbox', keyboard: ["Tab", "Esc"], labels: ["label"] },
    api: api_text_field,
  },
  {
    slug: 'text-area', name: { zh: '多行文本', en: 'Text area' }, kind: 'component',
    file: 'src/components/text-area.tsx', category: 'form', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'textbox', keyboard: ["Tab"], labels: ["label"] },
    api: api_text_area,
  },
  {
    slug: 'combo-box', name: { zh: '组合框', en: 'Combo box' }, kind: 'component',
    file: 'src/components/combo-box.tsx', category: 'form', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'combobox', keyboard: ["↑↓", "Home", "End", "Enter", "Esc"], labels: ["label"] },
    api: api_combo_box,
  },
  {
    slug: 'multi-combo-box', name: { zh: '多选组合框', en: 'Multi combo box' }, kind: 'component',
    file: 'src/components/multi-combo-box.tsx', category: 'form', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'listbox', keyboard: ["↑↓", "Space", "Enter", "Esc", "Backspace"], labels: ["label"] },
    api: api_multi_combo_box,
  },
  {
    slug: 'async-combo-box', name: { zh: '异步组合框', en: 'Async combo box' }, kind: 'component',
    file: 'src/components/async-combo-box.tsx', category: 'form', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'combobox', keyboard: ["↑↓", "Enter", "Esc"], labels: ["label"] },
    api: api_async_combo_box,
  },
  {
    slug: 'check-box', name: { zh: '复选框', en: 'Checkbox' }, kind: 'component',
    file: 'src/components/check-box.tsx', category: 'form', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'checkbox', keyboard: ["Space"], labels: ["label"] },
    api: api_check_box,
  },
  {
    slug: 'radio-group', name: { zh: '单选组', en: 'Radio group' }, kind: 'component',
    file: 'src/components/radio-group.tsx', category: 'form', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'radiogroup', keyboard: ["↑↓", "Space"], labels: ["label"] },
    api: api_radio_group,
  },
  {
    slug: 'toggle-switch', name: { zh: '开关', en: 'Toggle switch' }, kind: 'component',
    file: 'src/components/toggle-switch.tsx', category: 'form', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'switch', keyboard: ["Space"], labels: ["label"] },
    api: api_toggle_switch,
  },
  {
    slug: 'date-field', name: { zh: '日期字段', en: 'Date field' }, kind: 'component',
    file: 'src/components/date-field.tsx', category: 'form', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'dialog', keyboard: ["↑↓", "←→", "Enter", "Esc"], labels: ["label"] },
    api: api_date_field,
  },
  {
    slug: 'page-header', name: { zh: '页头', en: 'Page header' }, kind: 'component',
    file: 'src/components/page-header.tsx', category: 'layout', interactive: false,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'banner', keyboard: [], labels: ["标题"] },
    api: api_page_header,
  },
  {
    slug: 'toolbar', name: { zh: '工具栏', en: 'Toolbar' }, kind: 'component',
    file: 'src/components/toolbar.tsx', category: 'layout', interactive: false,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'toolbar', keyboard: ["Tab"], labels: ["工具栏"] },
    api: api_toolbar,
  },
  {
    slug: 'panel', name: { zh: '面板', en: 'Panel' }, kind: 'component',
    file: 'src/components/panel.tsx', category: 'layout', interactive: false,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'region', keyboard: [], labels: ["标题"] },
    api: api_panel,
  },
  {
    slug: 'metric', name: { zh: '指标', en: 'Metric' }, kind: 'component',
    file: 'src/components/metric.tsx', category: 'layout', interactive: false,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'group', keyboard: [], labels: ["标签"] },
    api: api_metric,
  },
  {
    slug: 'record-table', name: { zh: '记录表格', en: 'Record table' }, kind: 'component',
    file: 'src/components/record-table.tsx', category: 'data', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'table', keyboard: ["Tab", "Enter", "Space"], labels: ["caption"] },
    api: api_record_table,
  },
  {
    slug: 'pagination', name: { zh: '分页', en: 'Pagination' }, kind: 'component',
    file: 'src/components/pagination.tsx', category: 'data', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'navigation', keyboard: ["Tab", "Enter"], labels: ["页码"] },
    api: api_pagination,
  },
  {
    slug: 'bulk-action-bar', name: { zh: '批量操作条', en: 'Bulk action bar' }, kind: 'component',
    file: 'src/components/bulk-action-bar.tsx', category: 'data', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'region', keyboard: ["Esc"], labels: ["批量操作"] },
    api: api_bulk_action_bar,
  },
  {
    slug: 'row-action-menu', name: { zh: '行操作菜单', en: 'Row action menu' }, kind: 'component',
    file: 'src/components/row-action-menu.tsx', category: 'data', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'menu', keyboard: ["Enter", "↑↓", "Esc"], labels: ["行操作"] },
    api: api_row_action_menu,
  },
  {
    slug: 'status-tag', name: { zh: '状态标签', en: 'Status tag' }, kind: 'component',
    file: 'src/components/status-tag.tsx', category: 'data', interactive: false,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'status', keyboard: [], labels: ["文字"] },
    api: api_status_tag,
    contract: {
      spec: 'docs/todo/kern-ui-组件库与组件指南/07-组件API规范.md#10-statustag--emptystate--skeleton--inlinealert',
      states: [
        { id: 'default', selectors: ['.kern-status-tag'], tokens: ['--accent-soft', '--font-meta', '--ink'],
          note: { zh: '静态标签：一律浅底，靠 tone 改字色与底', en: 'Static tag: always soft fill; tone only shifts ink and fill' } },
        { id: 'focus-visible', selectors: ['.kern-status-tag button:focus-visible'], tokens: ['--focus-ring'],
          note: { zh: '仅当带删除键时生效；标签本体不可聚焦', en: 'Only when a remove button is present; the tag itself is not focusable' } },
      ],
      tokens: ['--accent-soft', '--accent', '--on-accent', '--line-strong', '--danger', '--warning', '--info', '--ink', '--font-meta', '--focus-ring'],
      forbidden: [
        { zh: '渐变、圆角、阴影', en: 'Gradients, radius, shadows' },
        { zh: '把标签做成可点按钮（删除键除外）', en: 'Making the tag clickable (except the remove button)' },
        { zh: '页面手拼颜色代替 tone', en: 'Hand-assembled colors instead of tone' },
      ],
    },
  },
  {
    slug: 'empty-state', name: { zh: '空态', en: 'Empty state' }, kind: 'component',
    file: 'src/components/empty-state.tsx', category: 'feedback', interactive: false,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'status', keyboard: [], labels: ["标题"] },
    api: api_empty_state,
  },
  {
    slug: 'skeleton', name: { zh: '骨架', en: 'Skeleton' }, kind: 'component',
    file: 'src/components/skeleton.tsx', category: 'feedback', interactive: false,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'presentation', keyboard: [], labels: [] },
    api: api_skeleton,
  },
  {
    slug: 'inline-alert', name: { zh: '内联提示', en: 'Inline alert' }, kind: 'component',
    file: 'src/components/inline-alert.tsx', category: 'feedback', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'alert', keyboard: ["Tab"], labels: ["标题"] },
    api: api_inline_alert,
  },
  {
    slug: 'modal', name: { zh: '模态框', en: 'Modal' }, kind: 'component',
    file: 'src/components/modal.tsx', category: 'overlay', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'dialog', keyboard: ["Tab", "Shift+Tab", "Esc"], labels: ["title"] },
    api: api_modal,
  },
  {
    slug: 'toast', name: { zh: '轻提示', en: 'Toast' }, kind: 'component',
    file: 'src/components/toast.tsx', category: 'feedback', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'status', keyboard: ["Tab"], labels: ["消息"] },
    api: api_toast,
  },
  {
    slug: 'tab-set', name: { zh: '标签集', en: 'Tab set' }, kind: 'component',
    file: 'src/components/tab-set.tsx', category: 'navigation', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'tablist', keyboard: ["←→", "Home", "End"], labels: ["ariaLabel"] },
    api: api_tab_set,
  },
  {
    slug: 'command-palette', name: { zh: '命令面板', en: 'Command palette' }, kind: 'component',
    file: 'src/components/command-palette.tsx', category: 'navigation', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'dialog', keyboard: ["↑↓", "Enter", "Esc"], labels: ["label"] },
    api: api_command_palette,
  },
  {
    slug: 'chart-frame', name: { zh: '图表框', en: 'Chart frame' }, kind: 'component',
    file: 'src/components/chart-frame.tsx', category: 'data', interactive: false,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'figure', keyboard: [], labels: ["summary"] },
    api: api_chart_frame,
  },
  {
    slug: 'qr-code-panel', name: { zh: '二维码面板', en: 'QR code panel' }, kind: 'component',
    file: 'src/components/qr-code-panel.tsx', category: 'feedback', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'img', keyboard: ["Tab"], labels: ["title"] },
    api: api_qr_code_panel,
  },
  {
    slug: 'file-drop-zone', name: { zh: '文件拖放区', en: 'File drop zone' }, kind: 'component',
    file: 'src/components/file-drop-zone.tsx', category: 'form', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'button', keyboard: ["Enter", "Space"], labels: ["label"] },
    api: api_file_drop_zone,
  },
  {
    slug: 'description-list', name: { zh: '事实列表', en: 'Description list' }, kind: 'component',
    file: 'src/components/description-list.tsx', category: 'data', interactive: false,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'list', keyboard: [], labels: ["term"] },
    api: api_description_list,
  },
  {
    slug: 'save-bar', name: { zh: '保存条', en: 'Save bar' }, kind: 'component',
    file: 'src/components/save-bar.tsx', category: 'layout', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'region', keyboard: ["Tab"], labels: ["label"] },
    api: api_save_bar,
  },
  {
    slug: 'code-block', name: { zh: '代码块', en: 'Code block' }, kind: 'component',
    file: 'src/components/code-block.tsx', category: 'data', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'figure', keyboard: ["Tab"], labels: ["copy"] },
    api: api_code_block,
  },
  {
    slug: 'ip-list-editor', name: { zh: 'IP 列表编辑', en: 'IP list editor' }, kind: 'component',
    file: 'src/components/ip-list-editor.tsx', category: 'form', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'group', keyboard: ["Tab", "Enter"], labels: ["label"] },
    api: api_ip_list_editor,
  },
]

export const bySlug = (slug: string) => registry.find((x) => x.slug === slug)
