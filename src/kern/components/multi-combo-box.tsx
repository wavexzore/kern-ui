import * as Popover from '@radix-ui/react-popover'
import { Check, ChevronDown, X } from 'lucide-react'
import { useId, useState } from 'react'
import { useControllable } from '../lib/use-controllable'
import { useInertRoot } from '../lib/use-inert-root'
import { useKern } from '../provider'
import type { ComboBoxOption } from './combo-box'

export type MultiComboBoxProps = {
  value?: string[]; defaultValue?: string[]; onValueChange?: (v: string[]) => void
  options: ComboBoxOption[]; placeholder?: string; max?: number; maxHint?: string
  disabled?: boolean; invalid?: boolean; id?: string; 'aria-label'?: string; 'aria-labelledby'?: string; 'aria-describedby'?: string
}
export function MultiComboBox({ value, defaultValue = [], onValueChange, options, placeholder, max, maxHint, disabled, invalid, id, ...aria }: MultiComboBoxProps) {
  const { labels } = useKern()
  const [v, setV] = useControllable(value, defaultValue, onValueChange)
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  useInertRoot(open)
  const listId = useId()
  const toggle = (val: string) => {
    if (v.includes(val)) setV(v.filter((x) => x !== val))
    else if (!max || v.length < max) setV([...v, val])
  }
  const filtered = options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()))
  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild disabled={disabled}>
        <div {...aria} className="kern-multi-combo-box" id={id} role="combobox" aria-expanded={open} aria-controls={listId} aria-invalid={invalid || undefined} aria-label={aria['aria-label']} tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') { e.preventDefault(); setOpen(true) } }}>
          {v.slice(0, 2).map((val) => {
            const label = options.find((o) => o.value === val)?.label ?? val
            return <span key={val} className="kern-multi-combo-box__tag">{label}<button type="button" aria-label={labels.removeStatusTag(label)} onClick={(e) => { e.stopPropagation(); toggle(val) }}><X size={11} /></button></span>
          })}
          {v.length > 2 ? <span className="kern-multi-combo-box__count">+{v.length - 2}</span> : null}
          {!v.length ? <span className="kern-multi-combo-box__placeholder">{placeholder}</span> : null}
          <span className="kern-multi-combo-box__arrow"><ChevronDown size={14} /></span>
        </div>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content className="kern-popover kern-popover--trigger" align="start" sideOffset={6}>
          <input className="kern-multi-combo-box__search" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => { if (e.key === 'Backspace' && !query && v.length) setV(v.slice(0, -1)) }} aria-label={labels.search} autoFocus />
          <div className="kern-listbox" id={listId} role="listbox" aria-multiselectable="true">
            {filtered.map((o) => {
              const selected = v.includes(o.value)
              const atMax = !!max && v.length >= max && !selected
              return <button key={o.value} type="button" role="option" aria-selected={selected} disabled={o.disabled || atMax} className="kern-option" onClick={() => toggle(o.value)}>{selected ? <Check size={13} /> : null}{o.label}</button>
            })}
            {!filtered.length ? <span className="kern-form-field__hint kern-listbox__hint">{labels.noResults}</span> : null}
          </div>
          {max && v.length >= max ? <p className="kern-form-field__hint kern-listbox__max">{maxHint ?? labels.maxHint(max)}</p> : null}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}
