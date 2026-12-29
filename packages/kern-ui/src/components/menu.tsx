import type { ReactNode } from 'react'

export type MenuItem = { id: string; label: string; icon?: ReactNode; href?: string; badge?: number }
export type MenuGroup = { id: string; title: string; items: MenuItem[] }
export type MenuProps = { groups: MenuGroup[]; selected?: string; onSelect?: (id: string) => void; label: string }
export function Menu({ groups, selected, onSelect, label }: MenuProps) {
  return (
    <nav className="kern-menu-nav" aria-label={label}>
      {groups.map((group) => (
        <div key={group.id} className="kern-menu-nav__group">
          <p className="kern-menu-nav__title" id={`menu-${group.id}`}>{group.title}</p>
          <ul className="kern-menu-nav__list" aria-labelledby={`menu-${group.id}`}>
            {group.items.map((item) => (
              <li key={item.id}>
                <a
                  className="kern-menu-nav__item"
                  href={item.href ?? '#'}
                  aria-current={selected === item.id ? 'page' : undefined}
                  onClick={(e) => { if (!item.href && onSelect) { e.preventDefault(); onSelect(item.id) } }}
                >
                  {item.icon}<span className="kern-menu-nav__label">{item.label}</span>
                  {item.badge ? <span className="kern-menu-nav__badge">{item.badge}</span> : null}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}
