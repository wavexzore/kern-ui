import { AlertCircle, CheckCircle2, Info, TriangleAlert, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { useKern } from '../provider'
export type InlineAlertProps = { tone: 'info' | 'success' | 'warn' | 'error'; title?: ReactNode; children: ReactNode; action?: ReactNode; onClose?: () => void }
export function InlineAlert({ tone, title, children, action, onClose }: InlineAlertProps) {
  const { labels } = useKern()
  const Icon = tone === 'error' || tone === 'warn' ? TriangleAlert : tone === 'success' ? CheckCircle2 : Info
  return <div className="kern-inline-alert" data-tone={tone} role={tone === 'error' ? 'alert' : undefined}><span className="kern-inline-alert__icon" aria-hidden="true">{Icon === AlertCircle ? <AlertCircle size={15} /> : <Icon size={15} />}</span><div className="kern-inline-alert__body">{title ? <div className="kern-inline-alert__title">{title}</div> : null}<div>{children}</div>{action}</div>{onClose ? <button type="button" className="kern-inline-alert__close" aria-label={labels.close} onClick={onClose}><X size={14} /></button> : null}</div>
}
