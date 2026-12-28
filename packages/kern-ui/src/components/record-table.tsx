import type { ReactNode } from 'react'
import { cn } from '../lib/cn'
import { useKern } from '../provider'
import { CheckBox } from './check-box'
import { EmptyState } from './empty-state'
import { Skeleton } from './skeleton'

export type RecordColumn<T> = {
  key: string; header: ReactNode; width?: string; align?: 'left' | 'right'; sortable?: boolean; render: (row: T) => ReactNode
}
type Base<T> = {
  rows: T[]; columns: RecordColumn<T>[]; rowKey: (row: T) => string
  caption: string; captionVisible?: boolean; rowHeaderKey?: string
  sort?: { key: string; dir: 'asc' | 'desc' }
  onSortChange?: (s: { key: string; dir: 'asc' | 'desc' } | undefined) => void
  onRowClick?: (row: T) => void; stickyActions?: boolean
  empty?: ReactNode; loading?: boolean; footer?: ReactNode
}
export type RecordTableProps<T> = Base<T> & (
  | { selectable: true; selected: Set<string>; onSelectedChange: (next: Set<string>) => void }
  | { selectable?: false; selected?: never; onSelectedChange?: never }
)

export function RecordTable<T>(props: RecordTableProps<T>) {
  const { rows, columns, rowKey, caption, captionVisible, rowHeaderKey, sort, onSortChange, onRowClick, stickyActions, empty, loading, footer } = props
  const { labels } = useKern()
  const selectable = props.selectable === true
  const selected = props.selectable === true ? props.selected : new Set<string>()
  const pageKeys = rows.map(rowKey)
  const all = pageKeys.length > 0 && pageKeys.every((k) => selected.has(k))
  const some = pageKeys.some((k) => selected.has(k))
  const toggleAll = () => {
    if (!props.selectable) return
    const next = new Set(props.selected)
    if (all) pageKeys.forEach((k) => next.delete(k))
    else pageKeys.forEach((k) => next.add(k))
    props.onSelectedChange(next)
  }
  const renderHeader = (c: RecordColumn<T>) => {
    const active = sort?.key === c.key
    const next = !active ? 'asc' : sort?.dir === 'asc' ? 'desc' : undefined
    if (c.sortable && onSortChange) return <button type="button" aria-label={next === 'desc' ? labels.sortDesc(String(c.header)) : labels.sortAsc(String(c.header))} onClick={() => onSortChange(next ? { key: c.key, dir: next } : undefined)}>{c.header}</button>
    return c.header
  }
  return (
    <div className="kern-record-table-wrap">
      <table className="kern-record-table" aria-busy={loading || undefined}>
        <caption className={captionVisible ? undefined : 'kern-sr-only'}>{caption}</caption>
        <colgroup>{selectable ? <col className="kern-record-table__check" /> : null}{columns.map((c) => <col key={c.key} style={{ width: c.width }} />)}</colgroup>
        <thead><tr>
          {selectable ? <th scope="col" className="kern-record-table__check"><CheckBox checked={all} indeterminate={some && !all} onCheckedChange={toggleAll} aria-label={labels.selectAllPage} /></th> : null}
          {columns.map((c) => <th key={c.key} scope="col" aria-sort={sort?.key === c.key ? (sort.dir === 'asc' ? 'ascending' : 'descending') : c.sortable ? 'none' : undefined} style={{ textAlign: c.align }} className={cn(stickyActions && c === columns[columns.length - 1] && 'kern-record-table__actions')}>{renderHeader(c)}</th>)}
        </tr></thead>
        <tbody>
          {loading ? <tr><td className="kern-record-table__empty" colSpan={columns.length + (selectable ? 1 : 0)}><Skeleton lines={3} /></td></tr>
            : rows.length === 0 ? <tr><td className="kern-record-table__empty" colSpan={columns.length + (selectable ? 1 : 0)}>{empty ?? <EmptyState kind="empty" title={labels.noData} />}</td></tr>
              : rows.map((row) => {
                const key = rowKey(row)
                const rowLabel = rowHeaderKey ? String((row as Record<string, unknown>)[rowHeaderKey] ?? key) : key
                return <tr
                  key={key}
                  data-selected={selected.has(key) || undefined}
                  data-clickable={onRowClick ? true : undefined}
                  tabIndex={onRowClick ? 0 : undefined}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  onKeyDown={onRowClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onRowClick(row) } } : undefined}
                >
                  {selectable ? <td className="kern-record-table__check" onClick={(e) => e.stopPropagation()}><CheckBox checked={selected.has(key)} onCheckedChange={() => {
                    const next = new Set(props.selectable ? props.selected : [])
                    if (next.has(key)) next.delete(key)
                    else next.add(key)
                    if (props.selectable) props.onSelectedChange(next)
                  }} aria-label={labels.selectRow(rowLabel)} /></td> : null}
                  {columns.map((c) => c.key === rowHeaderKey
                    ? <th key={c.key} scope="row" style={{ textAlign: c.align }}>{c.render(row)}</th>
                    : <td key={c.key} style={{ textAlign: c.align }} className={cn(stickyActions && c === columns[columns.length - 1] && 'kern-record-table__actions')}>{c.render(row)}</td>)}
                </tr>
              })}
        </tbody>
        {footer ? <tfoot><tr><td colSpan={columns.length + (selectable ? 1 : 0)}>{footer}</td></tr></tfoot> : null}
      </table>
    </div>
  )
}
