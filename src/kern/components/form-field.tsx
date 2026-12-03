import { cloneElement, isValidElement, useId, type ReactElement, type ReactNode } from 'react'
import { useKern } from '../provider'

export type FormFieldProps = {
  label: ReactNode; htmlFor?: string; hint?: ReactNode; error?: ReactNode
  required?: boolean; optional?: boolean; group?: boolean; children: ReactElement
}

export function FormField({ label, htmlFor, hint, error, required, optional, group, children }: FormFieldProps) {
  const { labels } = useKern()
  const auto = useId()
  const child = isValidElement(children) ? children : null
  const childProps = (child?.props ?? {}) as Record<string, unknown>
  const id = htmlFor ?? (childProps.id as string | undefined) ?? `form-field-${auto.replace(/:/g, '')}`
  const hintId = hint && !error ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined
  const control = child ? cloneElement(child, {
    id: group ? undefined : id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    'aria-required': required || undefined,
    'aria-labelledby': group ? `${id}-label` : undefined,
  } as Record<string, unknown>) : children
  return (
    <div className="kern-form-field">
      <label className="kern-form-field__label" id={`${id}-label`} htmlFor={group ? undefined : id}>
        {label}{required ? <><span className="kern-form-field__req" aria-hidden="true"> *</span><span className="kern-form-field__hint"> {labels.required}</span></> : null}{optional ? <span className="kern-form-field__hint"> ({labels.optional})</span> : null}
      </label>
      {control}
      {error ? <span className="kern-form-field__error" id={errorId} role="alert">{error}</span> : hint ? <span className="kern-form-field__hint" id={hintId}>{hint}</span> : null}
    </div>
  )
}
