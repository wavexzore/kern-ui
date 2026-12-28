import { Check, Code2, Copy } from 'lucide-react'
import { lazy, Suspense, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { CodeBlock, Trigger, useKern } from '@wavexzore/kern-ui'
import { demos } from '../demos.generated'

export function Demo({ id }: { id: string }) {
  const { slug } = useParams()
  const { labels } = useKern()
  const key = id.includes('/') || !slug ? id : `${slug}/${id}`
  const [raw, setRaw] = useState('')
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const item = demos[key]
  const [Comp] = useState(() => (item ? lazy(item.load) : null))
  useEffect(() => {
    let live = true
    item?.raw().then((m) => { if (live) setRaw(m.default) })
    return () => { live = false }
  }, [item])
  if (!Comp) return <div className="kern-demo"><div className="kern-demo__stage">Missing demo: {key}</div></div>
  const copy = async () => {
    if (!raw) return
    try { await navigator.clipboard.writeText(raw) } catch { /* ignored */ }
    setCopied(true); window.setTimeout(() => setCopied(false), 1500)
  }
  return (
    <div className="kern-demo">
      <div className="kern-demo__stage"><Suspense fallback={<span className="kern-form-field__hint">{labels.loading}…</span>}><Comp /></Suspense></div>
      <div className="kern-demo__bar">
        <code>{key}</code>
        <span className="kern-demo__tools">
          <Trigger variant="text" size="sm" aria-label={labels.copy} onClick={copy}>{copied ? <Check size={14} /> : <Copy size={14} />}</Trigger>
          <Trigger variant="text" size="sm" aria-label={labels.source} aria-expanded={open} onClick={() => setOpen((v) => !v)}><Code2 size={14} /></Trigger>
        </span>
      </div>
      {open && raw ? <CodeBlock code={raw} language="text" maxHeight={320} /> : null}
    </div>
  )
}
