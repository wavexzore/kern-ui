import { Check, ChevronDown, X } from 'lucide-react'
import { useEffect } from 'react'
import { useControllable } from '../lib/use-controllable'
import { useKern } from '../provider'
import { EmptyState } from './empty-state'
import { useOverlay } from '../lib/overlay/use-overlay'
import { ensureOverlayRoot } from '../lib/overlay/overlay-root'

const EMPTY = '\u0000'
export type ComboBoxOption = { value: string; label: string; disabled?: boolean; indent?: number; description?: string }
export type ComboBoxProps = {
  value?: string; defaultValue?: string; onValueChange?: (v: string) => void
  options: ComboBoxOption[]; placeholder?: string; clearable?: boolean; size?: 'sm' | 'md'
  disabled?: boolean; invalid?: boolean; id?: string; 'aria-label'?: string; 'aria-labelledby'?: string; 'aria-describedby'?: string; name?: string
}
export function ComboBox({ value, defaultValue = '', onValueChange, options, placeholder, clearable, size = 'md', disabled, invalid, id, name, ...aria }: ComboBoxProps) {
  const { labels } = useKern()
  const [v, setV] = useControllable(value, defaultValue, onValueChange)
  const label = aria['aria-label'] ?? aria['aria-labelledby'] ?? placeholder ?? labels.menu
  const ov = useOverlay({ tier: 'select', role: 'listbox', label, offset: 6, disabled })
  const { Root, Trigger, Surface } = ov.adapter
  const Portal = ov.adapter.Portal!
  const Value = ov.adapter.Value!
  const Icon = ov.adapter.Icon!
  const Viewport = ov.adapter.Viewport!
  const Item = ov.adapter.Item!
  const ItemIndicator = ov.adapter.ItemIndicator!
  const ItemText = ov.adapter.ItemText!
  const host = ensureOverlayRoot()
  // Radix Select 只写 aria-hidden；补 inert 让背景既不可点也对 axe 明确
  useEffect(() => {
    const root = document.getElementById('root')
    if (!root) return
    if (ov.open) root.setAttribute('inert', '')
    else root.removeAttribute('inert')
    return () => root.removeAttribute('inert')
  }, [ov.open])
  return (
    <div className="kern-combo-box">
      <Root open={ov.open} onOpenChange={(next: boolean) => (next ? ov.show('trigger') : ov.hide('program'))} value={v === '' ? EMPTY : v} onValueChange={(n: string) => setV(n === EMPTY ? '' : n)} disabled={disabled} name={name} modal={false}>
        <Trigger asChild>
          <button
            {...aria}
            {...ov.triggerProps}
            id={id}
            className="kern-combo-box__trigger"
            data-size={size}
            data-placeholder={!v}
            aria-invalid={invalid || undefined}
            aria-label={aria['aria-label']}
          >
            <span className="kern-combo-box__value" data-placeholder={!v || undefined}><Value placeholder={placeholder ?? ''} /></span>
            <span className="kern-combo-box__actions">
              {clearable && v ? <span role="button" tabIndex={0} className="kern-combo-box__clear" aria-label={labels.clear} onPointerDown={(e) => e.stopPropagation()} onClick={(e) => { e.stopPropagation(); setV('') }} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); setV('') } }}><X size={13} /></span> : null}
              <Icon><ChevronDown size={14} /></Icon>
            </span>
          </button>
        </Trigger>
        <Portal container={host ?? undefined}>
          <Surface
            ref={ov.surfaceRef} dto={ov.dto} z={ov.z} a11y={ov.a11y}
            onEscape={ov.onEscape} onOutside={ov.onOutside} className="kern-combo-box__content" style={{ zIndex: ov.z }}
          >
            <Viewport>
              <Item value={EMPTY} className="kern-combo-box__item"><ItemText>{placeholder ?? '—'}</ItemText></Item>
              {options.map((o) => (
                <Item key={o.value} value={o.value} disabled={o.disabled} className="kern-combo-box__item" style={{ paddingInlineStart: 10 + (o.indent ?? 0) * 12 }}>
                  <ItemIndicator><Check size={13} /></ItemIndicator>
                  <ItemText>{o.label}</ItemText>
                </Item>
              ))}
              {!options.length ? <EmptyState kind="empty" title={labels.noResults} /> : null}
            </Viewport>
          </Surface>
        </Portal>
      </Root>
    </div>
  )
}
