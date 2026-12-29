import type { ReactNode } from 'react'

export type BreadcrumbItem = { label: string; href?: string; onClick?: () => void }
export type BreadcrumbProps = { items: BreadcrumbItem[]; label?: string; separator?: ReactNode }
export function Breadcrumb({ items, label = '面包屑', separator = '/' }: BreadcrumbProps) {
  return (
    <nav className="kern-breadcrumb" aria-label={label}>
      <ol className="kern-breadcrumb__list">
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <li key={`${item.label}-${i}`} className="kern-breadcrumb__item">
              {last || (!item.href && !item.onClick)
                ? <span className="kern-breadcrumb__current" aria-current={last ? 'page' : undefined}>{item.label}</span>
                : <a className="kern-breadcrumb__link" href={item.href ?? '#'} onClick={(e) => { if (!item.href && item.onClick) { e.preventDefault(); item.onClick() } }}>{item.label}</a>}
              {!last ? <span className="kern-breadcrumb__sep" aria-hidden="true">{separator}</span> : null}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
