import { useState, type ReactNode } from 'react'

export type CollapseItem = { id: string; title: string; content: ReactNode }
export type CollapseProps = { items: CollapseItem[]; defaultOpen?: string[]; multiple?: boolean; label: string }
export function Collapse({ items, defaultOpen = [], multiple, label }: CollapseProps) {
  const [open, setOpen] = useState<string[]>(defaultOpen)
  const toggle = (id: string) => setOpen((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : multiple ? [...prev, id] : [id])
  return (
    <div className="kern-collapse" aria-label={label}>
      {items.map((item) => {
        const expanded = open.includes(item.id)
        return (
          <div key={item.id} className="kern-collapse__item" data-open={expanded ? '' : undefined}>
            <h3 className="kern-collapse__head">
              <button type="button" className="kern-collapse__trigger" aria-expanded={expanded} aria-controls={`collapse-${item.id}`} onClick={() => toggle(item.id)}>
                {item.title}
                <span className="kern-collapse__icon" aria-hidden="true">{expanded ? '−' : '+'}</span>
              </button>
            </h3>
            {expanded ? <div className="kern-collapse__panel" id={`collapse-${item.id}`} role="region">{item.content}</div> : null}
          </div>
        )
      })}
    </div>
  )
}
