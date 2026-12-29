import { useEffect, useState } from 'react'

export type InputNumberProps = {
  value?: number; defaultValue?: number; onChange?: (v: number) => void
  min?: number; max?: number; step?: number; label: string
  disabled?: boolean; invalid?: boolean; id?: string; size?: 'sm' | 'md'
}
const clamp = (v: number, min?: number, max?: number) => Math.min(max ?? Infinity, Math.max(min ?? -Infinity, v))
export function InputNumber({ value, defaultValue = 0, onChange, min, max, step = 1, label, disabled, invalid, id, size = 'md' }: InputNumberProps) {
  const [inner, setInner] = useState(defaultValue)
  const [text, setText] = useState(String(value ?? defaultValue))
  const current = value ?? inner
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setText(String(current)) }, [current])
  const commit = (next: number) => {
    const safe = clamp(next, min, max)
    if (value === undefined) setInner(safe)
    setText(String(safe))
    onChange?.(safe)
  }
  return (
    <div className="kern-input-number" data-size={size} data-disabled={disabled ? '' : undefined}>
      <button type="button" className="kern-input-number__step" aria-label={`${label} 减`} disabled={disabled || (min !== undefined && current <= min)} onClick={() => commit(current - step)}>−</button>
      <input
        id={id}
        className="kern-input-number__input"
        role="spinbutton"
        inputMode="numeric"
        value={text}
        disabled={disabled}
        aria-label={label}
        aria-invalid={invalid || undefined}
        aria-valuenow={current}
        aria-valuemin={min}
        aria-valuemax={max}
        onChange={(e) => setText(e.target.value)}
        onBlur={() => { const n = Number(text); commit(Number.isFinite(n) ? n : current) }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowUp') { e.preventDefault(); commit(current + step) }
          if (e.key === 'ArrowDown') { e.preventDefault(); commit(current - step) }
          if (e.key === 'Enter') { e.preventDefault(); const n = Number(text); commit(Number.isFinite(n) ? n : current) }
        }}
      />
      <button type="button" className="kern-input-number__step" aria-label={`${label} 加`} disabled={disabled || (max !== undefined && current >= max)} onClick={() => commit(current + step)}>+</button>
    </div>
  )
}
