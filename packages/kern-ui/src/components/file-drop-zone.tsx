import { UploadCloud } from 'lucide-react'
import { useId, useRef, useState, type DragEvent, type ReactNode } from 'react'
import { useKern } from '../provider'

export type FileDropZoneProps = {
  label: string; accept?: string; maxSizeMb?: number; multiple?: boolean
  onFiles: (files: File[]) => void; hint?: ReactNode; error?: ReactNode; disabled?: boolean; id?: string
}
export function FileDropZone({ label, accept, maxSizeMb = 10, multiple, onFiles, hint, error, disabled, id }: FileDropZoneProps) {
  const auto = useId(); const inputId = id ?? `drop-${auto.replace(/:/g, '')}`
  const input = useRef<HTMLInputElement>(null); const [dragging, setDragging] = useState(false); const [localError, setLocalError] = useState('')
  const { labels } = useKern()
  const matches = (file: File) => !accept || accept.split(',').some((rule) => {
    const r = rule.trim()
    if (r.endsWith('/*')) return file.type.startsWith(r.slice(0, -1))
    if (r.startsWith('.')) return file.name.toLowerCase().endsWith(r.toLowerCase())
    return file.type === r
  })
  const handle = (files: FileList | null) => {
    if (!files) return
    const all = [...files]
    const limit = multiple ? 10 : 1
    if (all.length > limit) { setLocalError(labels.fileCount(limit)); return }
    const unsupported = all.find((f) => !matches(f))
    if (unsupported) { setLocalError(labels.fileType(unsupported.name)); return }
    const tooBig = all.find((f) => f.size > maxSizeMb * 1024 * 1024)
    if (tooBig) { setLocalError(`${tooBig.name} > ${maxSizeMb}MB`); return }
    setLocalError('')
    onFiles(multiple ? all : all.slice(0, 1))
  }
  const drop = (e: DragEvent) => { e.preventDefault(); setDragging(false); handle(e.dataTransfer.files) }
  return (
    <div className="kern-stack">
      <div className="kern-file-drop-zone" data-dragging={dragging} role="button" aria-label={label} tabIndex={0} aria-controls={inputId} aria-describedby={[hint ? `${inputId}-hint` : '', localError || error ? `${inputId}-error` : ''].filter(Boolean).join(' ') || undefined} aria-disabled={disabled || undefined}
        onClick={() => !disabled && input.current?.click()} onKeyDown={(e) => { if (!disabled && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); input.current?.click() } }}
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }} onDragLeave={() => setDragging(false)} onDrop={drop}>
        <UploadCloud size={20} aria-hidden="true" /><p className="kern-file-drop-zone__label">{label}</p>
        <input ref={input} id={inputId} type="file" accept={accept} multiple={multiple} aria-label={label} onChange={(e) => handle(e.target.files)} />
      </div>
      {hint ? <span className="kern-form-field__hint" id={`${inputId}-hint`}>{hint}</span> : null}
      {error || localError ? <span className="kern-form-field__error" id={`${inputId}-error`} role="alert">{error ?? localError}</span> : null}
      <span className="kern-sr-only">{labels.dropFile}</span>
    </div>
  )
}
