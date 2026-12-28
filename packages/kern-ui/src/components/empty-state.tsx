import { Inbox, SearchX } from 'lucide-react'
import type { ReactNode } from 'react'
export type EmptyStateProps = { kind: 'empty' | 'no-match' | 'out-of-range' | 'result' | '403' | '404'; title: ReactNode; description?: ReactNode; action?: ReactNode; code?: string }
export function EmptyState({ kind, title, description, action, code }: EmptyStateProps) {
  return <div className="kern-empty"><span className="kern-empty__icon" aria-hidden="true">{kind === 'no-match' ? <SearchX size={16} /> : kind === '403' || kind === '404' ? <span className="kern-empty__kind">{kind}</span> : <Inbox size={16} />}</span>{code ? <span className="kern-empty__code">{code}</span> : null}<span className="kern-empty__title">{title}</span>{description ? <span className="kern-empty__desc">{description}</span> : null}{action}</div>
}
