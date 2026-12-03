import type { ReactNode } from 'react'
import { Trigger } from './trigger'
import { useKern } from '../provider'

export type SaveBarProps = { visible: boolean; dirty: boolean; busy?: boolean; label: string; onSave: () => void; onReset: () => void; message?: ReactNode }
export function SaveBar({ visible, dirty, busy, label, onSave, onReset, message }: SaveBarProps) {
  const { labels } = useKern()
  if (!visible) return null
  return <div className="kern-savebar" role="region" aria-label={label}><span className="kern-savebar__msg">{message ?? (dirty ? labels.unsaved : '')}</span><Trigger variant="default" size="sm" onClick={onReset}>{labels.clear}</Trigger><Trigger size="sm" disabled={!dirty} loading={busy} onClick={onSave}>{labels.save}</Trigger></div>
}
