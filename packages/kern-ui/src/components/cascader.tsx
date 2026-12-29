import { ChevronDown } from 'lucide-react'
import { cloneElement, isValidElement, useState, type ReactElement } from 'react'
import { useOverlay } from '../lib/overlay/use-overlay'
import { ensureOverlayRoot } from '../lib/overlay/overlay-root'

export type CascaderOption = { value: string; label: string; children?: CascaderOption[] }
export type CascaderProps = { options: CascaderOption[]; label: string; placeholder?: string; onChange?: (path: string[]) => void; disabled?: boolean }
export function Cascader({ options, label, placeholder, onChange, disabled }: CascaderProps) {
  const ov = useOverlay({ tier: 'popover', role: 'dialog', label, offset: 4, disabled })
  const { Root, Trigger, Surface } = ov.adapter
  const Portal = ov.adapter.Portal!
  const host = ensureOverlayRoot()
  const [path, setPath] = useState<string[]>([])
  const [shown, setShown] = useState<string[]>([])
  const columns = [options]
  let cursor = options
  for (const id of shown) {
    const next = cursor.find((o) => o.value === id)?.children
    if (!next) break
    columns.push(next); cursor = next
  }
  const pick = (depth: number, option: CascaderOption) => {
    const nextShown = [...shown.slice(0, depth), option.value]
    const nextPath = [...path.slice(0, depth), option.value]
    setShown(nextShown); setPath(nextPath)
    if (!option.children?.length) { onChange?.(nextPath); ov.hide('select') }
  }
  const trigger: ReactElement = <button type="button" className="kern-trigger" data-variant="default" aria-label={label} disabled={disabled}>{path.length ? path.join(' / ') : placeholder ?? '选择'}<ChevronDown size={14} /></button>
  const child = isValidElement(trigger) ? cloneElement(trigger as ReactElement<Record<string, unknown>>, { ...ov.triggerProps, ref: ov.triggerRef }) : trigger
  return (
    <Root open={ov.open} onOpenChange={(v: boolean) => (v ? ov.show('trigger') : ov.hide('program'))}>
      <Trigger asChild>{child}</Trigger>
      <Portal container={host ?? undefined}>
        <Surface ref={ov.surfaceRef} dto={ov.dto} z={ov.z} a11y={ov.a11y} dismissible={ov.dismissible} onEscape={ov.onEscape} onOutside={ov.onOutside} className="kern-popover kern-popover--scroll kern-cascader" style={{ zIndex: ov.z }}>
          <div className="kern-cascader__columns">
            {columns.map((col, depth) => (
              <ul key={depth} className="kern-cascader__column" role="listbox" aria-label={`${label} ${depth + 1}`}>
                {col.map((option) => (
                  <li key={option.value}>
                    <button type="button" role="option" aria-selected={shown[depth] === option.value} className="kern-cascader__option" onClick={() => pick(depth, option)}>
                      {option.label}<span aria-hidden="true">{option.children?.length ? '›' : ''}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </Surface>
      </Portal>
    </Root>
  )
}
