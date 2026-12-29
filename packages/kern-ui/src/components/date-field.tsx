import { useOverlay } from '../lib/overlay/use-overlay'
import { CalendarDays } from 'lucide-react'
import { useState } from 'react'
import { DayPicker, type DateRange } from 'react-day-picker'
import { enUS, zhCN } from 'react-day-picker/locale'
import { useKern } from '../provider'
import { ensureOverlayRoot } from '../lib/overlay/overlay-root'

type RangeValue = { from: string; to: string }
export type DateFieldProps = {
  mode?: 'single' | 'range'
  value?: string | RangeValue
  onChange?: (v: string | RangeValue) => void
  min?: string; max?: string
  presets?: Array<{ label: string; from: string; to: string }>
  locale?: string; timeZone?: string; id?: string; 'aria-label'?: string; 'aria-labelledby'?: string; 'aria-describedby'?: string
}
const parse = (s?: string) => (s ? new Date(`${s}T00:00:00`) : undefined)
const fmt = (d?: Date) => (d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` : '')
const disabled = (min?: string, max?: string) => [
  ...(min ? [{ before: parse(min) as Date }] : []),
  ...(max ? [{ after: parse(max) as Date }] : []),
]

export function DateField({ mode = 'single', value, onChange, min, max, presets = [], locale, timeZone, id, ...aria }: DateFieldProps) {
  const { labels, locale: ctxLocale } = useKern()
  const pickerLocale = (locale ?? ctxLocale).toLowerCase().startsWith('zh') ? zhCN : enUS
  const pickerLabels = { labelPrevious: () => labels.previousMonth, labelNext: () => labels.nextMonth }
  const single = typeof value === 'string' ? value : ''
  const [text, setText] = useState(single)
  const [now] = useState(() => Date.now())
  const [innerRange, setInnerRange] = useState<RangeValue>({ from: '', to: '' })
  const range = typeof value === 'object' && value ? value : innerRange
  const selectedSingle = parse(single)
  const selectedRange: DateRange | undefined = range.from
    ? { from: parse(range.from), to: parse(range.to) }
    : undefined
  const commitSingle = (d: Date | undefined) => {
    const s = d ? fmt(d) : ''
    setText(s)
    onChange?.(s)
  }
  const commitRange = (r: DateRange | undefined) => {
    const next = { from: r?.from ? fmt(r.from) : '', to: r?.to ? fmt(r.to) : '' }
    if (typeof value !== 'object') setInnerRange(next)
    onChange?.(next)
  }
  const display = mode === 'range' ? [range.from, range.to].filter(Boolean).join(' ~ ') : value !== undefined ? single : text
  const today = fmt(new Date(now))
  const monthStart = `${today.slice(0, 8)}01`
  const builtIn = mode === 'range'
    ? [
      { label: labels.today, from: today, to: today },
      { label: labels.last7, from: fmt(new Date(now - 6 * 86400000)), to: today },
      { label: labels.last30, from: fmt(new Date(now - 29 * 86400000)), to: today },
      { label: labels.thisMonth, from: monthStart, to: today },
    ]
    : [{ label: labels.today, from: today, to: today }]
  const ov = useOverlay({ tier: 'popover', role: 'dialog', label: labels.chooseDate, offset: 6 })
  const { Root, Trigger, Surface } = ov.adapter
  const Portal = ov.adapter.Portal!
  const host = ensureOverlayRoot()
  const shownPresets = presets.length ? presets : builtIn
  const preset = (p: { from: string; to: string }) => {
    if (mode === 'range') { if (typeof value !== 'object') setInnerRange({ from: p.from, to: p.to }); onChange?.({ from: p.from, to: p.to }) }
    else { setText(p.from); onChange?.(p.from) }
  }
  return (
    <div className="kern-date-field">
      <input
        {...aria}
        id={id}
        className="kern-date-field__input"
        value={display}
        readOnly={mode === 'range'}
        placeholder={mode === 'range' ? 'YYYY-MM-DD ~ YYYY-MM-DD' : 'YYYY-MM-DD'}
        onChange={(e) => { setText(e.target.value); onChange?.(e.target.value) }}
        aria-label={aria['aria-label'] ?? labels.chooseDate}
      />
      <Root open={ov.open} onOpenChange={(next: boolean) => (next ? ov.show('trigger') : ov.hide('program'))}>
        <Trigger asChild>
          <button type="button" className="kern-trigger" data-variant="default" data-size="sm" aria-label={labels.chooseDate}><CalendarDays size={14} /></button>
        </Trigger>
        <Portal container={host ?? undefined}>
          <Surface
            ref={ov.surfaceRef} dto={ov.dto} z={ov.z} a11y={ov.a11y} dismissible={ov.dismissible}
            onEscape={ov.onEscape} onOutside={ov.onOutside} className="kern-popover" style={{ zIndex: ov.z }}
          >
            {shownPresets.length ? <div className="kern-date-field__presets">{shownPresets.map((p) => <button key={p.label} type="button" className="kern-trigger" data-variant="text" data-size="sm" onClick={() => preset(p)}>{p.label}</button>)}</div> : null}
            {mode === 'range' ? (
              <DayPicker
                className="kern-calendar"
                locale={pickerLocale}
                labels={pickerLabels}
                mode="range"
                selected={selectedRange}
                onSelect={commitRange}
                disabled={disabled(min, max)}
                defaultMonth={selectedRange?.from}
                showOutsideDays
              />
            ) : (
              <DayPicker
                className="kern-calendar"
                locale={pickerLocale}
                labels={pickerLabels}
                mode="single"
                selected={selectedSingle}
                onSelect={commitSingle}
                disabled={disabled(min, max)}
                defaultMonth={selectedSingle}
                showOutsideDays
              />
            )}
            {timeZone ? <p className="kern-date-field__tz">{timeZone}</p> : null}
          </Surface>
        </Portal>
      </Root>
    </div>
  )
}
