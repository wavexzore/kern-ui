import { lazy, Suspense, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { CodeBlock, useKern } from '@/kern'
import { demos } from '../demos.generated'

export function Demo({ id }: { id: string }) {
  const { slug } = useParams()
  const { labels } = useKern()
  const key = id.includes('/') || !slug ? id : `${slug}/${id}`
  const [raw, setRaw] = useState('')
  const item = demos[key]
  const [Comp] = useState(() => (item ? lazy(item.load) : null))
  useEffect(() => {
    let live = true
    item?.raw().then((m) => { if (live) setRaw(m.default) })
    return () => { live = false }
  }, [item])
  if (!Comp) return <div className="kern-demo"><div className="kern-demo__stage">Missing demo: {key}</div></div>
  return (
    <div className="kern-demo">
      <div className="kern-demo__stage"><Suspense fallback={<span className="kern-form-field__hint">{labels.loading}…</span>}><Comp /></Suspense></div>
      <div className="kern-demo__bar"><span className="kern-form-field__hint" style={{ marginInlineEnd: 'auto' }}>{key}</span></div>
      {raw ? <details><summary className="kern-form-field__hint" style={{ padding: '6px 10px' }}>{labels.source}</summary><CodeBlock code={raw} language="text" maxHeight={240} /></details> : null}
    </div>
  )
}
