import type { ReactNode } from 'react'

export type DescriptionListProps = { items: Array<{ term: ReactNode; description: ReactNode; wide?: boolean }>; columns?: 1 | 2 | 3 }
export function DescriptionList({ items, columns = 1 }: DescriptionListProps) {
  return (
    <dl className="kern-dl" data-cols={columns}>
      {items.map((item, i) => (
        <div key={i} className="kern-dl__row" data-wide={item.wide || undefined}>
          <dt>{item.term}</dt>
          <dd className={item.description == null || item.description === '' ? 'kern-dl__empty' : undefined}>{item.description == null || item.description === '' ? '—' : item.description}</dd>
        </div>
      ))}
    </dl>
  )
}
