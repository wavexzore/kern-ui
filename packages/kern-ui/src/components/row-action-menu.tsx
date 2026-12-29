import { MoreHorizontal } from 'lucide-react'
import { type ReactNode } from 'react'
import { Trigger } from './trigger'
import { useKern } from '../provider'
import { useOverlay } from '../lib/overlay/use-overlay'
import { ensureOverlayRoot } from '../lib/overlay/overlay-root'

export type RowActionItem = { label: string; icon?: ReactNode; onSelect: () => void; danger?: boolean; visible?: boolean }
export type RowActionMenuProps = { items: RowActionItem[]; label: (rowLabel: string) => string }
export function RowActionMenu({ items, label }: RowActionMenuProps) {
  const { labels } = useKern()
  const rowLabel = label('')
  const ov = useOverlay({ tier: 'menu', role: 'menu', align: 'start', offset: 4, modal: false })
  const { Root, Trigger: RTrigger, Surface } = ov.adapter
  const Portal = ov.adapter.Portal!
  const Item = ov.adapter.Item!
  const host = ensureOverlayRoot()
  const visible = items.filter((i) => i.visible !== false)
  const direct = visible.slice(0, 2)
  const rest = visible.slice(2)
  return (
    <div className="kern-row-action-menu">
      {direct.map((i) => i.icon
        ? <Trigger key={i.label} variant="text" size="sm" icon={i.icon} aria-label={i.label} onClick={(e) => { e.stopPropagation(); i.onSelect() }} />
        : <Trigger key={i.label} variant="text" size="sm" onClick={(e) => { e.stopPropagation(); i.onSelect() }}>{i.label}</Trigger>)}
      {rest.length ? (
        <Root open={ov.open} onOpenChange={(v: boolean) => (v ? ov.show('trigger') : ov.hide('program'))} modal={false}>
          <RTrigger asChild>
            <Trigger variant="text" size="sm" aria-label={rowLabel || labels.moreActions('')} onClick={(e) => e.stopPropagation()}>
              <MoreHorizontal size={15} />
            </Trigger>
          </RTrigger>
          <Portal container={host ?? undefined}>
            <Surface
              ref={ov.surfaceRef} dto={ov.dto} z={ov.z} a11y={ov.a11y} dismissible={ov.dismissible}
              onEscape={ov.onEscape} onOutside={ov.onOutside} className="kern-menu" style={{ zIndex: ov.z }}
            >
              {rest.map((i) => (
                <Item
                  key={i.label}
                  className="kern-menu__item"
                  data-danger={i.danger || undefined}
                  aria-label={i.label}
                  onSelect={() => i.onSelect()}
                >
                  {i.icon}{i.label}
                </Item>
              ))}
            </Surface>
          </Portal>
        </Root>
      ) : null}
    </div>
  )
}
