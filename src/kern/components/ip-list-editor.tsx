import { Plus, Trash2 } from 'lucide-react'
import { useMemo, useRef, useState, type ReactNode } from 'react'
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
  const [bad, setBad] = useState<Set<number>>(new Set())
  const refs = useRef<Array<HTMLInputElement | null>>([])
  const duplicates = useMemo(() => {
    const seen = new Map<string, number[]>()
    value.forEach((v, i) => { if (v) seen.set(v, [...(seen.get(v) ?? []), i]) })
    return new Set([...seen.values()].filter((rows) => rows.length > 1).flat())
  }, [value])
  const update = (i: number, v: string) => {
    const next = [...value]
    next[i] = v
    onChange(next)
    const b = new Set(bad)
    if (v && !valid(v)) b.add(i)
    else b.delete(i)
    setBad(b)
  }
  const add = (at: number) => {
    if (value.length >= max) return
    const next = [...value.slice(0, at + 1), '', ...value.slice(at + 1)]
    onChange(next)
    window.setTimeout(() => refs.current[at + 1]?.focus(), 0)
  }
  const remove = (i: number) => {
    const next = value.filter((_, n) => n !== i)
    onChange(next.length ? next : [''])
    setBad(new Set())
    window.setTimeout(() => refs.current[Math.min(i, next.length - 1)]?.focus(), 0)
  }
  const invalidRows = [...new Set([...bad, ...duplicates])].sort((a, b) => a - b)
  const messages = [
    bad.size ? labels.ipInvalid([...bad].sort((a, b) => a - b).map((n) => n + 1).join(', ')) : '',
    duplicates.size ? labels.ipDuplicate([...duplicates].sort((a, b) => a - b).map((n) => n + 1).join(', ')) : '',
  ].filter(Boolean)
  return (
    <div className="kern-ip" aria-label={label} role="group">
      {value.map((v, i) => (
        <div key={i} className="kern-ip__row" data-invalid={invalidRows.includes(i) || undefined}>
          <span className="kern-ip__n">{i + 1}</span>
          <input
            ref={(node) => { refs.current[i] = node }}
            className="kern-ip__input"
            value={v}
            disabled={disabled}
            aria-label={`${label} ${i + 1}`}
            aria-invalid={invalidRows.includes(i) || undefined}
            onChange={(e) => update(i, e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); add(i) } }}
            onPaste={(e) => {
              const text = e.clipboardData.getData('text')
              if (/[\n,]/.test(text)) {
                e.preventDefault()
                onChange([...value.slice(0, i), ...text.split(/[\n,]+/).map((s) => s.trim()).filter(Boolean)].slice(0, max))
                setBad(new Set())
              }
            }}
          />
          <Trigger variant="text" size="sm" aria-label={labels.removeStatusTag(String(i + 1))} disabled={disabled || value.length <= 1} onClick={() => remove(i)}><Trash2 size={13} /></Trigger>
        </div>
      ))}
      {messages.length ? <span className="kern-ip__err" role="alert">{messages.join('；')}</span> : error ? <span className="kern-ip__err" role="alert">{error}</span> : null}
      <div className="kern-row">
        <Trigger variant="default" size="sm" icon={<Plus size={13} />} disabled={disabled || value.length >= max} onClick={() => add(value.length - 1)}>{labels.add}</Trigger>
        <span className="kern-form-field__hint">{value.length}/{max}</span>
      </div>
    </div>
  )
}
