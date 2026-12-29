import type { ReactNode } from 'react'

export type TimelineItem = { id: string; title: string; time?: string; description?: ReactNode; tone?: 'default' | 'success' | 'danger' }
export type TimelineProps = { items: TimelineItem[]; label: string }
export function Timeline({ items, label }: TimelineProps) {
  return (
    <ol className="kern-timeline" aria-label={label}>
      {items.map((item) => (
        <li key={item.id} className="kern-timeline__item" data-tone={item.tone ?? 'default'}>
          <span className="kern-timeline__dot" aria-hidden="true" />
          <div className="kern-timeline__body">
            <p className="kern-timeline__title">{item.title}</p>
            {item.time ? <time className="kern-timeline__time">{item.time}</time> : null}
            {item.description ? <div className="kern-timeline__desc">{item.description}</div> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}
