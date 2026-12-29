import { useOverlay } from '../lib/overlay/use-overlay'
import { Check, ChevronDown, RefreshCw, X } from 'lucide-react'
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { useControllable } from '../lib/use-controllable'
import { useKern } from '../provider'
import type { ComboBoxOption } from './combo-box'
import { Skeleton } from './skeleton'
import { ensureOverlayRoot } from '../lib/overlay/overlay-root'

export type AsyncComboBoxProps = {
  value?: string; onValueChange?: (v: string) => void
  loadOptions: (query: string, signal: AbortSignal) => Promise<ComboBoxOption[]>
  defaultOptions?: ComboBoxOption[]; debounceMs?: number; minChars?: number
  placeholder?: string; clearable?: boolean; id?: string; 'aria-label'?: string; 'aria-labelledby'?: string; 'aria-describedby'?: string
}
export function AsyncComboBox({ value, onValueChange, loadOptions, defaultOptions = [], debounceMs = 300, minChars = 1, placeholder, clearable, id, ...aria }: AsyncComboBoxProps) {
  const { labels } = useKern()
  const [v, setV] = useControllable(value, '', onValueChange)
  const [query, setQuery] = useState('')
  const [options, setOptions] = useState<ComboBoxOption[]>(defaultOptions)
  const [state, setState] = useState<'idle' | 'loading' | 'error' | 'success'>('idle')
  const [error, setError] = useState('')
  const seq = useRef(0)
  const controller = useRef<AbortController | null>(null)
  const listId = useId()
  const label = aria['aria-label'] ?? placeholder ?? labels.search
  const ov = useOverlay({ tier: 'popover', role: 'dialog', label, align: 'start', offset: 6, width: 'anchor' })
  const { Root, Trigger, Surface } = ov.adapter
  const Portal = ov.adapter.Portal!
  const host = ensureOverlayRoot()

  const load = useCallback((q: string) => {
    controller.current?.abort()
    if (q.length < minChars) { setState('idle'); return }
    const ctrl = new AbortController(); controller.current = ctrl
    const current = ++seq.current
    setState('loading'); setError('')
    loadOptions(q, ctrl.signal).then((next) => {
      if (current !== seq.current) return
      setOptions(next); setState('success')
    }).catch((e) => {
      if (ctrl.signal.aborted || current !== seq.current) return
      setState('error'); setError(e instanceof Error ? e.message : labels.confirmFailed)
    })
  }, [labels.confirmFailed, loadOptions, minChars])
  useEffect(() => {
    const t = window.setTimeout(() => load(query), debounceMs)
    return () => { window.clearTimeout(t); controller.current?.abort() }
  }, [debounceMs, load, query])

  const selected = options.find((o) => o.value === v)
  return (
    <Root open={ov.open} onOpenChange={(next: boolean) => (next ? ov.show('trigger') : ov.hide('program'))}>
      <Trigger asChild>
        <div {...aria} {...ov.triggerProps} className="kern-combo-box__trigger" id={id} role="combobox" aria-expanded={ov.open} aria-controls={listId} aria-label={aria['aria-label']} tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') { e.preventDefault(); ov.show('trigger') } }}>
          <span className="kern-combo-box__value" data-placeholder={!selected || undefined}>{selected?.label ?? placeholder ?? ''}</span>
          <span className="kern-combo-box__actions">
            {clearable && v ? <span role="button" tabIndex={0} className="kern-combo-box__clear" aria-label={labels.clear} onPointerDown={(e) => e.stopPropagation()} onClick={(e) => { e.stopPropagation(); setV('') }} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); setV('') } }}><X size={13} /></span> : null}
            <ChevronDown size={14} />
          </span>
        </div>
      </Trigger>
      <Portal container={host ?? undefined}>
        <Surface
          ref={ov.surfaceRef} dto={ov.dto} z={ov.z} a11y={ov.a11y} dismissible={ov.dismissible}
          onEscape={ov.onEscape} onOutside={ov.onOutside} className="kern-popover kern-popover--trigger" style={{ zIndex: ov.z }}
        >
          <input className="kern-async-combo-box__input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={placeholder} aria-label={placeholder ?? labels.search} autoFocus />
          <div className="kern-listbox" id={listId} role="listbox">
            {state === 'loading' ? <div className="kern-listbox__hint"><Skeleton lines={3} /><span className="kern-sr-only">{labels.loading}</span></div> : null}
            {state === 'error' ? <div className="kern-inline-alert" data-tone="error" role="alert"><span className="kern-inline-alert__body">{error}</span><button type="button" className="kern-inline-alert__close" aria-label={labels.retry} onClick={() => load(query)}><RefreshCw size={13} /></button></div> : null}
            {state !== 'loading' && state !== 'error' && options.map((o) => (
              <button key={o.value} type="button" role="option" aria-selected={o.value === v} className="kern-option" onClick={() => { setV(o.value); setQuery(''); ov.hide('select') }}>
                {o.value === v ? <Check size={13} /> : null}{o.label}
              </button>
            ))}
            {state === 'success' && !options.length ? <span className="kern-form-field__hint kern-listbox__hint">{labels.noResults}</span> : null}
            {state === 'idle' && !options.length ? <span className="kern-form-field__hint kern-listbox__hint">{labels.noResults}</span> : null}
          </div>
        </Surface>
      </Portal>
    </Root>
  )
}
