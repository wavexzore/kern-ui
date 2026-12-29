export type ComponentStatus = 'draft' | 'stable' | 'deprecated'
export type TokenRef = `--${string}`
export type StateId = 'default' | 'hover' | 'focus-visible' | 'active' | 'disabled' | 'loading' | 'invalid' | 'readonly' | 'open' | 'checked' | 'empty' | 'busy'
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
import { api as api_tooltip } from './api/tooltip.api'
import { api as api_popover } from './api/popover.api'
import { api as api_dropdown } from './api/dropdown.api'
import { api as api_popconfirm } from './api/popconfirm.api'
import { api as api_progress } from './api/progress.api'
import { api as api_loading } from './api/loading.api'
import { api as api_divider } from './api/divider.api'
import { api as api_badge } from './api/badge.api'
import { api as api_avatar } from './api/avatar.api'
import { api as api_timeline } from './api/timeline.api'
import { api as api_input_number } from './api/input-number.api'
import { api as api_slider } from './api/slider.api'
import { api as api_breadcrumb } from './api/breadcrumb.api'
import { api as api_steps } from './api/steps.api'
import { api as api_menu } from './api/menu.api'
import { api as api_collapse } from './api/collapse.api'
import { api as api_watermark } from './api/watermark.api'
import { api as api_carousel } from './api/carousel.api'
import { api as api_drawer } from './api/drawer.api'
import { api as api_tree } from './api/tree.api'
import { api as api_tree_select } from './api/tree-select.api'
import { api as api_cascader } from './api/cascader.api'
import { api as api_time_picker } from './api/time-picker.api'
import { api as api_date_time_picker } from './api/date-time-picker.api'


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
import { contracts } from './contracts'

const baseRegistry: ComponentEntry[] = [
  {
    slug: 'trigger', name: { zh: '触发按钮', en: 'Trigger' }, kind: 'component',
    file: 'src/components/trigger.tsx', category: 'action', interactive: true,
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant'],
    a11y: { role: 'button', keyboard: ["Enter", "Space"], labels: ["可访问名"] },
    api: api_trigger,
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
    status: 'stable', since: '0.1.0', demos: ['basic', 'variant', 'nested'],
    a11y: { role: 'dialog', keyboard: ["Tab", "Shift+Tab", "Esc"], labels: ["title"] },
    api: api_modal,
  },
  {
    slug: 'tooltip', name: { zh: '文字提示', en: 'Tooltip' }, kind: 'component',
    file: 'src/components/tooltip.tsx', category: 'overlay', interactive: true,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'tooltip', keyboard: ["Esc"], labels: ["content"] },
    api: api_tooltip,
  },
  {
    slug: 'popover', name: { zh: '浮层', en: 'Popover' }, kind: 'component',
    file: 'src/components/popover.tsx', category: 'overlay', interactive: true,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'dialog', keyboard: ["Tab", "Shift+Tab", "Esc"], labels: ["label"] },
    api: api_popover,
  },
  {
    slug: 'dropdown', name: { zh: '下拉菜单', en: 'Dropdown' }, kind: 'component',
    file: 'src/components/dropdown.tsx', category: 'overlay', interactive: true,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'menu', keyboard: ["Enter", "Space", "↑↓", "Home", "End", "Esc"], labels: ["label"] },
    api: api_dropdown,
  },
  {
    slug: 'popconfirm', name: { zh: '气泡确认', en: 'Popconfirm' }, kind: 'component',
    file: 'src/components/popconfirm.tsx', category: 'overlay', interactive: true,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'alertdialog', keyboard: ["Tab", "Shift+Tab", "Esc"], labels: ["title"] },
    api: api_popconfirm,
  },
  {
    slug: 'progress', name: { zh: '进度', en: 'Progress' }, kind: 'component',
    file: 'src/components/progress.tsx', category: 'feedback', interactive: false,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'progressbar', keyboard: [], labels: ["label"] },
    api: api_progress,
  },
  {
    slug: 'loading', name: { zh: '加载', en: 'Loading' }, kind: 'component',
    file: 'src/components/loading.tsx', category: 'feedback', interactive: false,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'status', keyboard: [], labels: ["label"] },
    api: api_loading,
  },
  {
    slug: 'divider', name: { zh: '分割线', en: 'Divider' }, kind: 'component',
    file: 'src/components/divider.tsx', category: 'layout', interactive: false,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'separator', keyboard: [], labels: ["children"] },
    api: api_divider,
  },
  {
    slug: 'badge', name: { zh: '徽标', en: 'Badge' }, kind: 'component',
    file: 'src/components/badge.tsx', category: 'data', interactive: false,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'status', keyboard: [], labels: ["label"] },
    api: api_badge,
  },
  {
    slug: 'avatar', name: { zh: '头像', en: 'Avatar' }, kind: 'component',
    file: 'src/components/avatar.tsx', category: 'data', interactive: false,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'img', keyboard: [], labels: ["name"] },
    api: api_avatar,
  },
  {
    slug: 'timeline', name: { zh: '时间线', en: 'Timeline' }, kind: 'component',
    file: 'src/components/timeline.tsx', category: 'feedback', interactive: false,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'list', keyboard: [], labels: ["label"] },
    api: api_timeline,
  },
  {
    slug: 'input-number', name: { zh: '数字输入', en: 'Input number' }, kind: 'component',
    file: 'src/components/input-number.tsx', category: 'form', interactive: true,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'spinbutton', keyboard: ["↑", "↓", "Enter"], labels: ["label"] },
    api: api_input_number,
  },
  {
    slug: 'slider', name: { zh: '滑块', en: 'Slider' }, kind: 'component',
    file: 'src/components/slider.tsx', category: 'form', interactive: true,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'slider', keyboard: ["←", "→", "Home", "End"], labels: ["label"] },
    api: api_slider,
  },
  {
    slug: 'breadcrumb', name: { zh: '面包屑', en: 'Breadcrumb' }, kind: 'component',
    file: 'src/components/breadcrumb.tsx', category: 'navigation', interactive: false,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'navigation', keyboard: ["Tab"], labels: ["label"] },
    api: api_breadcrumb,
  },
  {
    slug: 'steps', name: { zh: '步骤条', en: 'Steps' }, kind: 'component',
    file: 'src/components/steps.tsx', category: 'navigation', interactive: false,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'list', keyboard: ["Tab"], labels: ["label"] },
    api: api_steps,
  },
  {
    slug: 'menu', name: { zh: '侧边菜单', en: 'Menu' }, kind: 'component',
    file: 'src/components/menu.tsx', category: 'navigation', interactive: true,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'navigation', keyboard: ["Tab", "Enter"], labels: ["label"] },
    api: api_menu,
  },
  {
    slug: 'collapse', name: { zh: '折叠面板', en: 'Collapse' }, kind: 'component',
    file: 'src/components/collapse.tsx', category: 'layout', interactive: true,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'region', keyboard: ["Enter", "Space"], labels: ["label"] },
    api: api_collapse,
  },
  {
    slug: 'watermark', name: { zh: '水印', en: 'Watermark' }, kind: 'component',
    file: 'src/components/watermark.tsx', category: 'layout', interactive: false,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'presentation', keyboard: [], labels: [] },
    api: api_watermark,
  },
  {
    slug: 'carousel', name: { zh: '轮播', en: 'Carousel' }, kind: 'component',
    file: 'src/components/carousel.tsx', category: 'data', interactive: true,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'region', keyboard: ["Tab", "Enter"], labels: ["label"] },
    api: api_carousel,
  },
  {
    slug: 'drawer', name: { zh: '抽屉', en: 'Drawer' }, kind: 'component',
    file: 'src/components/drawer.tsx', category: 'overlay', interactive: true,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'dialog', keyboard: ["Tab", "Shift+Tab", "Esc"], labels: ["title"] },
    api: api_drawer,
  },
  {
    slug: 'tree', name: { zh: '树', en: 'Tree' }, kind: 'component',
    file: 'src/components/tree.tsx', category: 'data', interactive: true,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'tree', keyboard: ["Tab", "Enter", "Space"], labels: ["label"] },
    api: api_tree,
  },
  {
    slug: 'tree-select', name: { zh: '树选择', en: 'Tree select' }, kind: 'component',
    file: 'src/components/tree-select.tsx', category: 'form', interactive: true,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'dialog', keyboard: ["Enter", "Esc"], labels: ["label"] },
    api: api_tree_select,
  },
  {
    slug: 'cascader', name: { zh: '级联选择', en: 'Cascader' }, kind: 'component',
    file: 'src/components/cascader.tsx', category: 'form', interactive: true,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'dialog', keyboard: ["Enter", "Esc"], labels: ["label"] },
    api: api_cascader,
  },
  {
    slug: 'time-picker', name: { zh: '时间选择', en: 'Time picker' }, kind: 'component',
    file: 'src/components/time-picker.tsx', category: 'form', interactive: true,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'listbox', keyboard: ["Enter", "Esc"], labels: ["label"] },
    api: api_time_picker,
  },
  {
    slug: 'date-time-picker', name: { zh: '日期时间', en: 'Date time picker' }, kind: 'component',
    file: 'src/components/date-time-picker.tsx', category: 'form', interactive: true,
    status: 'stable', since: '1.3.0', demos: ['basic', 'variant'],
    a11y: { role: 'dialog', keyboard: ["Enter", "Esc"], labels: ["label"] },
    api: api_date_time_picker,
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

// 契约按 slug 集中在 contracts.ts，导出时挂载
export const registry: ComponentEntry[] = baseRegistry.map((entry) =>
  contracts[entry.slug] ? { ...entry, contract: contracts[entry.slug] } : entry,
)

export const bySlug = (slug: string) => registry.find((x) => x.slug === slug)
