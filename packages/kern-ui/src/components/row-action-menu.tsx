import * as Menu from '@radix-ui/react-dropdown-menu'
import { MoreHorizontal } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { useInertRoot } from '../lib/use-inert-root'
import { Trigger } from './trigger'
import { useKern } from '../provider'

export type RowActionItem = { label: string; icon?: ReactNode; onSelect: () => void; danger?: boolean; visible?: boolean }
export type RowActionMenuProps = { items: RowActionItem[]; label: (rowLabel: string) => string }
export function RowActionMenu({ items, label }: RowActionMenuProps) {
  const { labels } = useKern()
  const rowLabel = label('')
  const [open, setOpen] = useState(false)
  useInertRoot(open)
  const visible = items.filter((i) => i.visible !== false)
  const direct = visible.slice(0, 2)
  const rest = visible.slice(2)
  return (
    <div className="kern-row-action-menu">
      {direct.map((i) => i.icon
        ? <Trigger key={i.label} variant="text" size="sm" icon={i.icon} aria-label={i.label} onClick={(e) => { e.stopPropagation(); i.onSelect() }} />
        : <Trigger key={i.label} variant="text" size="sm" onClick={(e) => { e.stopPropagation(); i.onSelect() }}>{i.label}</Trigger>)}
      {rest.length ? (
        <Menu.Root open={open} onOpenChange={setOpen}>
          <Menu.Trigger asChild><Trigger variant="text" size="sm" aria-label={rowLabel || labels.moreActions('')}><MoreHorizontal size={15} /></Trigger></Menu.Trigger>
          <Menu.Portal><Menu.Content className="kern-menu">{rest.map((i) => <Menu.Item key={i.label} className="kern-menu__item" data-danger={i.danger || undefined} onSelect={i.onSelect}>{i.icon}{i.label}</Menu.Item>)}</Menu.Content></Menu.Portal>
        </Menu.Root>
      ) : null}
    </div>
  )
}
