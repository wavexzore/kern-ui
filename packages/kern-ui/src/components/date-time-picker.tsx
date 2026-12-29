import { CalendarClock } from 'lucide-react'
import { cloneElement, isValidElement, useState, type ReactElement } from 'react'
import { useOverlay } from '../lib/overlay/use-overlay'
import { ensureOverlayRoot } from '../lib/overlay/overlay-root'
import { DateField } from './date-field'

export type DateTimePickerProps = { value?: string; onChange?: (v: string) => void; label: string; disabled?: boolean }
export function DateTimePicker({ value, onChange, label, disabled }: DateTimePickerProps) {
  const ov = useOverlay({ tier: 'popover', role: 'dialog', label, offset: 4, disabled })
  const { Root, Trigger, Surface } = ov.adapter
  const Portal = ov.adapter.Portal!
  const host = ensureOverlayRoot()
  const [date, setDate] = useState(value?.slice(0, 10) ?? '')
  const [time, setTime] = useState(value?.slice(11, 16) ?? '00:00')
  const commit = (nextDate: string, nextTime: string) => {
    setDate(nextDate); setTime(nextTime)
    if (nextDate && nextTime) onChange?.(`${nextDate}T${nextTime}`)
  }
  const trigger: ReactElement = <button type="button" className="kern-trigger" data-variant="default" aria-label={label} disabled={disabled}>{value ? value.replace('T', ' ') : '选择日期时间'}<CalendarClock size={14} /></button>
  const child = isValidElement(trigger) ? cloneElement(trigger as ReactElement<Record<string, unknown>>, { ...ov.triggerProps, ref: ov.triggerRef }) : trigger
  return (
    <Root open={ov.open} onOpenChange={(v: boolean) => (v ? ov.show('trigger') : ov.hide('program'))}>
      <Trigger asChild>{child}</Trigger>
      <Portal container={host ?? undefined}>
        <Surface ref={ov.surfaceRef} dto={ov.dto} z={ov.z} a11y={ov.a11y} dismissible={ov.dismissible} onEscape={ov.onEscape} onOutside={ov.onOutside} className="kern-popover kern-popover--scroll kern-date-time-picker" style={{ zIndex: ov.z }}>
          <DateField value={date} onChange={(v) => commit(typeof v === 'string' ? v : date, time)} aria-label={label} />
          <label className="kern-date-time-picker__time">时间
            <input className="kern-date-field__input" type="time" value={time} onChange={(e) => commit(date, e.target.value)} />
          </label>
        </Surface>
      </Portal>
    </Root>
  )
}
