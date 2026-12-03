import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { useKern } from '../provider'

export type CodeBlockProps = { code: string; language?: 'text' | 'json' | 'bash'; title?: string; collapsible?: boolean; defaultOpen?: boolean; maxHeight?: number }
export function CodeBlock({ code, language = 'text', title, collapsible, defaultOpen = true, maxHeight = 300 }: CodeBlockProps) {
  const { labels } = useKern(); const [open, setOpen] = useState(defaultOpen); const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(code) } catch { const ta = document.createElement('textarea'); ta.value = code; document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove() }
    setCopied(true); window.setTimeout(() => setCopied(false), 1500)
  }
  return <figure className="kern-code"><figcaption><span>{title ?? language}</span><span className="kern-row"><button type="button" className="kern-trigger" data-variant="text" data-size="sm" aria-label={copied ? labels.copied : labels.copy} onClick={copy}>{copied ? <Check size={13} /> : <Copy size={13} />}</button>{collapsible ? <button type="button" className="kern-trigger" data-variant="text" data-size="sm" aria-expanded={open} onClick={() => setOpen((o) => !o)}>{open ? labels.collapse : labels.expand}</button> : null}</span></figcaption>{open ? <pre style={{ maxHeight }}><code>{code}</code></pre> : null}</figure>
}
