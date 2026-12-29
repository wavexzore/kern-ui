export type ProgressProps = { value: number; max?: number; label?: string; tone?: 'accent' | 'success' | 'danger' | 'warning'; showValue?: boolean }
export function Progress({ value, max = 100, label, tone = 'accent', showValue }: ProgressProps) {
  const safe = Math.max(0, Math.min(value, max))
  const percent = max ? Math.round((safe / max) * 100) : 0
  return (
    <div className="kern-progress" data-tone={tone}>
      {label || showValue ? (
        <div className="kern-progress__head">
          <span className="kern-progress__label">{label}</span>
          {showValue ? <span className="kern-progress__value">{percent}%</span> : null}
        </div>
      ) : null}
      <div
        className="kern-progress__track"
        role="progressbar"
        aria-valuenow={safe}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label}
      >
        <span className="kern-progress__bar" style={{ inlineSize: `${percent}%` }} />
      </div>
    </div>
  )
}
