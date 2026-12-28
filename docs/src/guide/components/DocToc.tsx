import { useEffect, useState } from 'react'
import { useKern } from '@wavexzore/kern-ui'

type TocItem = { id: string; text: string; level: number }

export function DocToc() {
  const [items, setItems] = useState<TocItem[]>([])
  const { labels } = useKern()
  useEffect(() => {
    const node = document.querySelector('.kern-doc')
    if (!node) return
    const sync = () => {
      const headings = [...node.querySelectorAll('h2, h3')] as HTMLElement[]
      const next = headings.filter((h) => h.id).map((h) => ({ id: h.id, text: h.textContent ?? '', level: h.tagName === 'H2' ? 2 : 3 }))
      // MDX bodies mount after this effect; the observer keeps the TOC in sync.
      setItems((prev) => prev.length === next.length && prev.every((p, i) => p.id === next[i].id && p.text === next[i].text && p.level === next[i].level) ? prev : next)
    }
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(node, { subtree: true, childList: true })
    return () => observer.disconnect()
  }, [])
  if (!items.length) return null
  return <nav className="kern-toc" aria-label={labels.toc}><strong>{labels.toc}</strong>{items.map((i) => <a key={i.id} href={`#${i.id}`} style={{ paddingInlineStart: i.level === 3 ? 10 : 0 }}>{i.text}</a>)}</nav>
}
