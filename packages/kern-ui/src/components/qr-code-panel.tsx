import { Check, Copy, RefreshCw } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { useState } from 'react'
import { useKern } from '../provider'
import { Trigger } from './trigger'

export type QRCodePanelProps = {
  value: string; title: string; description?: string; amount?: string
  status?: 'pending' | 'paid' | 'expired'; onRefresh?: () => void
}
export function QRCodePanel({ value, title, description, amount, status = 'pending', onRefresh }: QRCodePanelProps) {
  const { labels } = useKern()
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(value) } catch {
      const input = document.createElement('textarea')
      input.value = value
      document.body.append(input)
      input.select()
      document.execCommand('copy')
      input.remove()
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1500)
  }
  return (
    <div className="kern-qr">
      <div className="kern-qr__code"><QRCodeSVG value={value} size={132} role="img" aria-label={`${title} ${amount ?? ''}`} /></div>
      <div className="kern-qr__body">
        <strong>{title}</strong>
        {amount ? <div className="kern-qr__amount">{amount}</div> : null}
        {description ? <p className="kern-form-field__hint">{description}</p> : null}
        <p className="kern-form-field__hint">{labels.statusLabel(labels.qrStatus(status))}</p>
        <code className="kern-qr__value">{value}</code>
        <div className="kern-row kern-row--spaced">
          <Trigger variant="default" size="sm" icon={copied ? <Check size={13} /> : <Copy size={13} />} onClick={copy}>{copied ? labels.copied : labels.copy}</Trigger>
          {onRefresh ? <Trigger variant="text" size="sm" icon={<RefreshCw size={13} />} onClick={onRefresh}>{labels.refresh}</Trigger> : null}
        </div>
      </div>
    </div>
  )
}
