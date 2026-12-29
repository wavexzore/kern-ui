import { Clock } from 'lucide-react'
import { cloneElement, isValidElement, useId, type ReactElement } from 'react'
import { useOverlay } from '../lib/overlay/use-overlay'
import { ensureOverlayRoot } from '../lib/overlay/overlay-root'

export type TimePickerProps = { value?: string; onChange?: (v: string) => void; label: string; minuteStep?: number; disabled?: boolean }
const times = (step: number) => {
  const list: string[] = []
  for (let m = 0; m < 24 * 60; m += step) list.push(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`)
  return list
}
export function TimePicker({ value, onChange, label, minuteStep = 30, disabled }: TimePickerProps) {
  const ov = useOverlay({ tier: 'popover', role: 'listbox', label, width: 'anchor', offset: 4, disabled })
  const { Root, Trigger, Surface } = ov.adapter
  const Portal = ov.adapter.Portal!
  const host = ensureOverlayRoot()
  const id = useId()
  const trigger: ReactElement = <button type="button" className="kern-trigger" data-variant="default" aria-label={label} disabled={disabled}>{value ?? '--:--'}<Clock size={14} /></button>
  const child = isValidElement(trigger) ? cloneElement(trigger as ReactElement<Record<string, unknown>>, { ...ov.triggerProps, ref: ov.triggerRef }) : trigger
  return (
    <Root open={ov.open} onOpenChange={(v: boolean) => (v ? ov.show('trigger') : ov.hide('program'))}>
      <Trigger asChild>{child}</Trigger>
      <Portal container={host ?? undefined}>
        <Surface ref={ov.surfaceRef} dto={ov.dto} z={ov.z} a11y={ov.a11y} dismissible={ov.dismissible} onEscape={ov.onEscape} onOutside={ov.onOutside} className="kern-popover kern-popover--trigger kern-popover--scroll kern-time-picker" style={{ zIndex: ov.z }}>
          <ul className="kern-time-picker__list" role="listbox" aria-labelledby={id} id={id}>
            {times(minuteStep).map((time) => (
              <li key={time} role="option" aria-selected={value === time}>
                <button type="button" className="kern-time-picker__option" data-selected={value === time ? '' : undefined} onClick={() => { onChange?.(time); ov.hide('select') }}>{time}</button>
              </li>
            ))}
          </ul>
        </Surface>
      </Portal>
    </Root>
  )
}
