import * as ComboBoxPrimitive from '@radix-ui/react-select'
import { Check, ChevronDown, X } from 'lucide-react'
import { useState } from 'react'
import { useControllable } from '../lib/use-controllable'
import { useInertRoot } from '../lib/use-inert-root'
import { useKern } from '../provider'
import { EmptyState } from './empty-state'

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
  const [open, setOpen] = useState(false)
  useInertRoot(open)
  return (
    <div className="kern-combo-box">
      <ComboBoxPrimitive.Root open={open} onOpenChange={setOpen} value={v === '' ? EMPTY : v} onValueChange={(n) => setV(n === EMPTY ? '' : n)} disabled={disabled} name={name}>
        <ComboBoxPrimitive.Trigger {...aria} id={id} className="kern-combo-box__trigger" data-size={size} data-placeholder={!v} aria-invalid={invalid || undefined} aria-label={aria['aria-label']}>
          <span className="kern-combo-box__value" data-placeholder={!v || undefined}><ComboBoxPrimitive.Value placeholder={placeholder ?? ''} /></span>
          <span className="kern-combo-box__actions">
            {clearable && v ? <span role="button" tabIndex={0} className="kern-combo-box__clear" aria-label={labels.clear} onPointerDown={(e) => e.stopPropagation()} onClick={(e) => { e.stopPropagation(); setV('') }} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); setV('') } }}><X size={13} /></span> : null}
            <ComboBoxPrimitive.Icon><ChevronDown size={14} /></ComboBoxPrimitive.Icon>
          </span>
        </ComboBoxPrimitive.Trigger>
        <ComboBoxPrimitive.Portal>
          <ComboBoxPrimitive.Content className="kern-combo-box__content" position="popper" sideOffset={6}>
            <ComboBoxPrimitive.Viewport>
              <ComboBoxPrimitive.Item value={EMPTY} className="kern-combo-box__item"><ComboBoxPrimitive.ItemText>{placeholder ?? '—'}</ComboBoxPrimitive.ItemText></ComboBoxPrimitive.Item>
              {options.map((o) => (
                <ComboBoxPrimitive.Item key={o.value} value={o.value} disabled={o.disabled} className="kern-combo-box__item" style={{ paddingInlineStart: 10 + (o.indent ?? 0) * 12 }}>
                  <ComboBoxPrimitive.ItemIndicator><Check size={13} /></ComboBoxPrimitive.ItemIndicator>
                  <ComboBoxPrimitive.ItemText>{o.label}</ComboBoxPrimitive.ItemText>
                </ComboBoxPrimitive.Item>
              ))}
              {!options.length ? <EmptyState kind="empty" title={labels.noResults} /> : null}
            </ComboBoxPrimitive.Viewport>
          </ComboBoxPrimitive.Content>
        </ComboBoxPrimitive.Portal>
      </ComboBoxPrimitive.Root>
    </div>
  )
}
