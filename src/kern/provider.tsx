import { createContext, useContext, useEffect, type ReactNode } from 'react'

export type KernLabels = {
  menu: string; close: string; cancel: string; ok: string; clear: string; loading: string; noResults: string; required: string; optional: string
  showPassword: string; hidePassword: string; selectAllPage: string
  selectRow: (name: string) => string; bulkActions: string; clearSelection: string
  moreActions: (name: string) => string; removeStatusTag: (name: string) => string
  previousMonth: string; nextMonth: string; today: string; chooseDate: string
  sortAsc: (column: string) => string; sortDesc: (column: string) => string
  page: (n: number) => string; previousPage: string; nextPage: string
  copy: string; copied: string; dropFile: string; confirmFailed: string
  toc: string; source: string; qrStatus: (s: 'pending' | 'paid' | 'expired') => string; maxHint: (n: number) => string; search: string; retry: string; total: (n: number) => string; threshold: (label: string, value: number) => string; statusLabel: (status: string) => string; fileType: (name: string) => string; fileCount: (n: number) => string; refresh: string; reset: string; last7: string; last30: string; thisMonth: string; noData: string; ipDuplicate: (rows: string) => string; srApi: string; save: string; unsaved: string; expand: string; collapse: string; add: string; ipInvalid: (rows: string) => string
}

const zh: KernLabels = {
  menu: '菜单', close: '关闭', cancel: '取消', ok: '确定', clear: '清除', loading: '加载中', noResults: '无匹配结果', required: '必填', optional: '可选',
  showPassword: '显示密码', hidePassword: '隐藏密码', selectAllPage: '全选当前页',
  selectRow: (n) => `选择 ${n}`, bulkActions: '批量操作', clearSelection: '清空选择',
  moreActions: (n) => `${n} 的更多操作`, removeStatusTag: (n) => `移除 ${n}`,
  previousMonth: '上个月', nextMonth: '下个月', today: '今天', chooseDate: '选择日期',
  sortAsc: (c) => `按 ${c} 升序`, sortDesc: (c) => `按 ${c} 降序`,
  page: (n) => `第 ${n} 页`, previousPage: '上一页', nextPage: '下一页',
  copy: '复制', copied: '已复制', dropFile: '选择文件', confirmFailed: '操作失败，请重试',
  toc: '本页目录', source: '源码', qrStatus: (s) => ({ pending: '待支付', paid: '已支付', expired: '已过期' })[s], maxHint: (n) => `最多 ${n} 项`, search: '搜索', retry: '重试', total: (n) => `${n} 条`, threshold: (label, value) => `阈值：${label}（${value}）`, statusLabel: (s) => `状态：${s}`, fileType: (n) => `${n} 类型不支持`, fileCount: (n) => `一次最多 ${n} 个文件`, refresh: '刷新', reset: '重置', last7: '近 7 天', last30: '近 30 天', thisMonth: '本月', noData: '暂无数据', ipDuplicate: (r) => `第 ${r} 行重复`, srApi: 'API', save: '保存', unsaved: '有未保存修改', expand: '展开', collapse: '收起', add: '添加', ipInvalid: (r) => `第 ${r} 行格式不正确`,
}

const en: KernLabels = {
  menu: 'Menu', close: 'Close', cancel: 'Cancel', ok: 'OK', clear: 'Clear', loading: 'Loading', noResults: 'No results', required: 'Required', optional: 'Optional',
  showPassword: 'Show password', hidePassword: 'Hide password', selectAllPage: 'Select all on this page',
  selectRow: (n) => `Select ${n}`, bulkActions: 'Bulk actions', clearSelection: 'Clear selection',
  moreActions: (n) => `More actions for ${n}`, removeStatusTag: (n) => `Remove ${n}`,
  previousMonth: 'Previous month', nextMonth: 'Next month', today: 'Today', chooseDate: 'Choose date',
  sortAsc: (c) => `Sort by ${c} ascending`, sortDesc: (c) => `Sort by ${c} descending`,
  page: (n) => `Page ${n}`, previousPage: 'Previous page', nextPage: 'Next page',
  copy: 'Copy', copied: 'Copied', dropFile: 'Choose file', confirmFailed: 'Action failed, try again',
  toc: 'On this page', source: 'Source', qrStatus: (s) => ({ pending: 'Pending', paid: 'Paid', expired: 'Expired' })[s], maxHint: (n) => `Max ${n} items`, search: 'Search', retry: 'Retry', total: (n) => `${n} items`, threshold: (label, value) => `Threshold: ${label} (${value})`, statusLabel: (s) => `Status: ${s}`, fileType: (n) => `${n} has an unsupported type`, fileCount: (n) => `At most ${n} files`, refresh: 'Refresh', reset: 'Reset', last7: 'Last 7 days', last30: 'Last 30 days', thisMonth: 'This month', noData: 'No data', ipDuplicate: (r) => `Row ${r} is duplicated`, srApi: 'API', save: 'Save', unsaved: 'Unsaved changes', expand: 'Expand', collapse: 'Collapse', add: 'Add', ipInvalid: (r) => `Row ${r} is invalid`,
}

type Ctx = { locale: string; dir: 'ltr' | 'rtl'; labels: KernLabels }
const KernCtx = createContext<Ctx | null>(null)
let warned = false
function warnMissingProvider() {
  if (warned) return
  warned = true
  console.warn('[kern] KernProvider is not mounted; falling back to en')
}

export function KernProvider({ locale, dir = 'ltr', labels, children }: { locale: string; dir?: 'ltr' | 'rtl'; labels?: Partial<KernLabels>; children: ReactNode }) {
  const base = locale.toLowerCase().startsWith('zh') ? zh : en
  return <KernCtx.Provider value={{ locale, dir, labels: { ...base, ...labels } }}>{children}</KernCtx.Provider>
}

export function useKern(): Ctx {
  const ctx = useContext(KernCtx)
  useEffect(() => { if (!ctx) warnMissingProvider() }, [ctx])
  return ctx ?? { locale: 'en', dir: 'ltr', labels: en }
}
