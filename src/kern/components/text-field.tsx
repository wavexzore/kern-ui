import { Eye, EyeOff, Search, X } from 'lucide-react'
import { useRef, useState, type InputHTMLAttributes, type ReactNode, type Ref } from 'react'
import { cn } from '../lib/cn'
import { useControllable } from '../lib/use-controllable'
import { useKern } from '../provider'

export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange'> & {
  value?: string; defaultValue?: string; onValueChange?: (v: string) => void
  size?: 'sm' | 'md' | 'lg'; clearable?: boolean; prefix?: ReactNode; suffix?: ReactNode; invalid?: boolean; ref?: Ref<HTMLInputElement>
}
export type TextAreaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean; ref?: Ref<HTMLTextAreaElement> }

export function TextField({
  value, defaultValue = '', onValueChange, size = 'md', clearable, prefix, suffix, invalid, className, type = 'text', ref, ...props
}: TextFieldProps) {
  const { labels } = useKern()
  const [v, setV] = useControllable(value, defaultValue, onValueChange)
  const inner = useRef<HTMLInputElement>(null)
  const attach = (node: HTMLInputElement | null) => {
    inner.current = node
    if (typeof ref === 'function') ref(node)
    else if (ref) ref.current = node
  }
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'
  const isSearch = type === 'search'
  const actualType = isPassword && show ? 'text' : type
  const actionCount = Number(Boolean(clearable && v)) + Number(isPassword)
  const clear = () => {
    setV('')
    inner.current?.focus()
  }
  return (
    <div className="kern-text-field-wrap" data-actions={actionCount}>
      {isSearch ? <span className="kern-text-field-wrap__icon" aria-hidden="true"><Search size={14} /></span> : prefix ? <span className="kern-text-field-wrap__icon">{prefix}</span> : null}
      <input
        ref={attach} type={actualType} className={cn('kern-text-field', className)} value={v} data-size={size}
        aria-invalid={invalid || undefined} maxLength={isSearch ? props.maxLength ?? 200 : props.maxLength}
        onChange={(e) => setV(e.target.value)} {...props}
        onKeyDown={(e) => {
          props.onKeyDown?.(e)
          if (e.key === 'Escape' && isSearch && clearable && v) { e.preventDefault(); clear() }
        }}
      />
      {clearable || isPassword || suffix ? (
        <span className="kern-text-field-wrap__actions">
          {clearable && v ? <button type="button" className="kern-text-field-wrap__clear" aria-label={labels.clear} onClick={clear}><X size={14} /></button> : null}
          {isPassword ? <button type="button" className="kern-text-field-wrap__clear" aria-label={show ? labels.hidePassword : labels.showPassword} aria-pressed={show} onClick={() => setShow((s) => !s)}>{show ? <EyeOff size={14} /> : <Eye size={14} />}</button> : suffix}
        </span>
      ) : null}
    </div>
  )
}

export function TextArea({ invalid, className, ...props }: TextAreaProps) {
  return <textarea className={cn('kern-text-area', className)} aria-invalid={invalid || undefined} {...props} />
}
