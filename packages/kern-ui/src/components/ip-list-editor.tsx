import { Plus, Trash2, TriangleAlert } from 'lucide-react'
import { useId, useMemo, useRef, type ReactNode } from 'react'
import { useKern } from '../provider'
import { Trigger } from './trigger'

export type IpListEditorProps = { value: string[]; onChange: (next: string[]) => void; max?: number; label: string; error?: ReactNode; disabled?: boolean }
const valid = (v: string) => {
  const [ip, prefix] = v.split('/')
  if (!/^(\d{1,3}\.){3}\d{1,3}$/.test(ip)) return false
  if (prefix !== undefined && (!/^\d{1,2}$/.test(prefix) || Number(prefix) > 32)) return false
  return ip.split('.').every((n) => Number(n) <= 255)
}

export function IpListEditor({ value, onChange, max = 100, label, error, disabled }: IpListEditorProps) {
  const { labels } = useKern()
  const errorId = useId()
  const refs = useRef<Array<HTMLInputElement | null>>([])
  const duplicates = useMemo(() => {
    const seen = new Map<string, number[]>()
    value.forEach((v, i) => { if (v) seen.set(v, [...(seen.get(v) ?? []), i]) })
    return new Set([...seen.values()].filter((rows) => rows.length > 1).flat())
  }, [value])
  const invalid = useMemo(() => {
    const rows = new Set<number>()
    value.forEach((v, i) => { if (v && !valid(v)) rows.add(i) })
    return rows
  }, [value])
  const invalidRows = useMemo(() => [...new Set([...invalid, ...duplicates])].sort((a, b) => a - b), [duplicates, invalid])
  const messages = [
    invalid.size ? labels.ipInvalid([...invalid].sort((a, b) => a - b).map((n) => n + 1).join(', ')) : '',
    duplicates.size ? labels.ipDuplicate([...duplicates].sort((a, b) => a - b).map((n) => n + 1).join(', ')) : '',
  ].filter(Boolean)
  const alert = messages.length ? messages.join('；') : error

  const update = (i: number, v: string) => {
    const next = [...value]
    next[i] = v
    onChange(next)
  }
  const add = (at: number) => {
    if (value.length >= max) return
    const next = [...value.slice(0, at + 1), '', ...value.slice(at + 1)]
    onChange(next)
    window.setTimeout(() => refs.current[at + 1]?.focus(), 0)
  }
  const remove = (i: number) => {
    const next = value.filter((_, n) => n !== i)
    const result = next.length ? next : ['']
    onChange(result)
    window.setTimeout(() => refs.current[Math.min(i, result.length - 1)]?.focus(), 0)
  }

  return (
    <div className="kern-ip" role="group" aria-label={label} data-disabled={disabled || undefined}>
      <div className="kern-ip__head">
        <span className="kern-ip__title">{label}</span>
        <span className="kern-ip__meta">IPv4 / CIDR</span>
        <span className="kern-ip__count" data-full={value.length >= max || undefined}>{value.length}/{max}</span>
      </div>
      <div className="kern-ip__list">
        {value.map((v, i) => {
          const isInvalid = invalidRows.includes(i)
          return (
            <div key={i} className="kern-ip__row" data-invalid={isInvalid || undefined}>
              <span className="kern-ip__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <input
                ref={(node) => { refs.current[i] = node }}
                className="kern-ip__input"
                value={v}
                disabled={disabled}
                maxLength={18}
                spellCheck={false}
                autoComplete="off"
                aria-label={`${label} ${i + 1}`}
                aria-invalid={isInvalid || undefined}
                aria-describedby={isInvalid ? errorId : undefined}
                onChange={(e) => update(i, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') { e.preventDefault(); add(i) }
                  else if (e.key === 'ArrowUp' && i > 0) { e.preventDefault(); refs.current[i - 1]?.focus() }
                  else if (e.key === 'ArrowDown' && i < value.length - 1) { e.preventDefault(); refs.current[i + 1]?.focus() }
                }}
                onPaste={(e) => {
                  const text = e.clipboardData.getData('text')
                  if (/[\n,]/.test(text)) {
                    e.preventDefault()
                    const incoming = text.split(/[\n,]+/).map((s) => s.trim()).filter(Boolean)
                    if (!incoming.length) return
                    onChange([...value.slice(0, i), ...incoming, ...value.slice(i + 1)].slice(0, max))
                  }
                }}
              />
              <Trigger variant="text" size="sm" aria-label={`${labels.removeStatusTag(label)} ${i + 1}`} disabled={disabled || value.length <= 1} onClick={() => remove(i)}><Trash2 size={13} /></Trigger>
            </div>
          )
        })}
      </div>
      <div className="kern-ip__foot">
        <Trigger variant="default" size="sm" icon={<Plus size={13} />} disabled={disabled || value.length >= max} onClick={() => add(value.length - 1)}>{labels.add}</Trigger>
        {value.length >= max ? <span className="kern-form-field__hint">{labels.maxHint(max)}</span> : null}
      </div>
      {alert ? (
        <div className="kern-ip__alert" id={errorId} role="alert">
          <TriangleAlert size={13} aria-hidden="true" />
          <span>{alert}</span>
        </div>
      ) : null}
    </div>
  )
}
