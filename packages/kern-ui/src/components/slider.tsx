import { useControllable } from '../lib/use-controllable'

export type SliderProps = {
  value?: number; defaultValue?: number; onChange?: (v: number) => void
  min?: number; max?: number; step?: number; label: string; disabled?: boolean; showValue?: boolean
}
export function Slider({ value, defaultValue = 0, onChange, min = 0, max = 100, step = 1, label, disabled, showValue }: SliderProps) {
  const [v, setV] = useControllable(value, defaultValue, onChange)
  return (
    <div className="kern-slider" data-disabled={disabled ? '' : undefined}>
      <input
        className="kern-slider__input"
        type="range"
        min={min}
        max={max}
        step={step}
        value={v}
        disabled={disabled}
        aria-label={label}
        onChange={(e) => setV(Number(e.target.value))}
      />
      {showValue ? <output className="kern-slider__value">{v}</output> : null}
    </div>
  )
}
