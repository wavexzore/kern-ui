import type { ReactNode } from 'react'
import { useKern } from '../provider'

export type BulkActionBarProps = { count: number; actions: ReactNode; onClear: () => void }
export function BulkActionBar({ count, actions, onClear }: BulkActionBarProps) {
  const { labels } = useKern()
  if (!count) return null
  return <div className="kern-bulk-action-bar" role="region" aria-label={labels.bulkActions} onKeyDown={(e) => { if (e.key === 'Escape') onClear() }}><span className="kern-bulk-action-bar__count">{count}</span>{actions}<button type="button" className="kern-trigger" data-variant="text" data-size="sm" onClick={onClear}>{labels.clearSelection}</button></div>
}
