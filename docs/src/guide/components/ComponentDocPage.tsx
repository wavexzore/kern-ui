import { MDXProvider } from '@mdx-js/react'
import { Suspense, useEffect, useState, type ComponentType } from 'react'
import { Link, useParams } from 'react-router-dom'
import { InlineAlert, StatusTag, useKern } from 'kern-ui'
import { bySlug } from 'kern-ui/registry'
import { loadComponentDoc } from '../loader'
import { ApiTable } from './ApiTable'
import { Demo } from './Demo'
import { DocToc } from './DocToc'

const mdxComponents = { Demo, ApiTable, a: (p: React.ComponentProps<'a'>) => <a {...p} target={p.href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer noopener" /> }

type DocState = { key: string; Comp: ComponentType }

export function ComponentDocPage() {
  const { slug = '' } = useParams()
  const entry = bySlug(slug)
  const { locale, labels } = useKern()
  const key = `${locale}:${slug}`
  const [doc, setDoc] = useState<DocState | null>(null)
  const [missingKey, setMissingKey] = useState<string | null>(null)
  useEffect(() => {
    let live = true
    if (!entry) return
    loadComponentDoc(locale, slug).then((m) => {
      if (!live) return
      if (m) setDoc({ key, Comp: m.default })
      else setMissingKey(key)
    })
    return () => { live = false }
  }, [entry, key, locale, slug])
  if (!entry || missingKey === key) return <div className="kern-content"><InlineAlert tone="error" title="404">未找到组件 {slug}。<Link to="/guide/components">返回总览</Link></InlineAlert></div>
  const Doc = doc?.key === key ? doc.Comp : null
  const zh = locale.startsWith('zh')
  return (
    <div className="kern-content">
      <div className="kern-doc">
        <article>
          <nav className="kern-doc__crumb" aria-label={zh ? '面包屑' : 'Breadcrumb'}>
            <Link to="/guide/components">{zh ? '组件' : 'Components'}</Link><span>/</span><span>{zh ? entry.name.zh : entry.name.en}</span>
          </nav>
          <div className="kern-doc__meta">
            <StatusTag tone={entry.status === 'stable' ? 'ok' : 'outline'}>{entry.status}</StatusTag>
            <code>{entry.file}</code>
            <span className="kern-doc__since">since {entry.since}</span>
          </div>
          {Doc ? <MDXProvider components={mdxComponents}><Suspense fallback={<p>{labels.loading}…</p>}><Doc /></Suspense></MDXProvider>  : <p>{labels.loading}…</p>}
          <h2 id="a11y-contract">{zh ? '可访问性契约' : 'A11y contract'}</h2>
          <ul><li>role: <code>{entry.a11y.role}</code></li><li>keyboard: {entry.a11y.keyboard.join(', ') || '—'}</li><li>labels: {entry.a11y.labels.join(', ') || '—'}</li></ul>
        </article>
        <DocToc />
      </div>
    </div>
  )
}
