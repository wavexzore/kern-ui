import { MDXProvider } from '@mdx-js/react'
import { Suspense, useEffect, useState, type ComponentType } from 'react'
import { Link, useParams } from 'react-router-dom'
import { InlineAlert, useKern } from '@wavexzore/kern-ui'
import { loadGuide } from '../loader'
import { Demo } from './Demo'
import { DocToc } from './DocToc'

type DocState = { key: string; Comp: ComponentType }

export function GuidePage() {
  const { slug = '' } = useParams()
  const { locale, labels } = useKern()
  const key = `${locale}:${slug}`
  const [doc, setDoc] = useState<DocState | null>(null)
  const [missingKey, setMissingKey] = useState<string | null>(null)
  useEffect(() => {
    let live = true
    loadGuide(locale, slug).then((m) => {
      if (!live) return
      if (m) setDoc({ key, Comp: m.default })
      else setMissingKey(key)
    })
    return () => { live = false }
  }, [key, locale, slug])
  if (missingKey === key) return <div className="kern-content"><InlineAlert tone="error" title="404">Guide not found. <Link to="/guide">Back</Link></InlineAlert></div>
  const Doc = doc?.key === key ? doc.Comp : null
  return <div className="kern-content"><div className="kern-doc"><article>{Doc ? <MDXProvider components={{ Demo }}><Suspense fallback={<p>{labels.loading}…</p>}><Doc /></Suspense></MDXProvider>  : <p>{labels.loading}…</p>}</article><DocToc /></div></div>
}
