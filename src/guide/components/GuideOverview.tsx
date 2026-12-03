import { Link } from 'react-router-dom'
import { PageHeader, StatusTag, useKern } from '@/kern'
import { registry } from '@/kern/registry'

const guides = ['design-principles','tokens','typography-density','quick-start','forms','data-table','overlays-toast','accessibility','i18n','testing','contributing']
export function GuideOverview() {
  const { locale } = useKern()
  const zh = locale.startsWith('zh')
  const groups = [...new Set(registry.map((r) => r.category))]
  return <div className="kern-content"><PageHeader kicker="UI KIT" title={zh ? '组件指南' : 'Component guide'} description={`${registry.length} components · 11 guides`} />
    <section className="kern-panel"><div className="kern-panel__body"><h2 className="kern-panel__title">{zh ? '指南' : 'Guides'}</h2><div className="kern-cards" style={{ marginTop: 10 }}>{guides.map((g) => <Link key={g} className="kern-card" to={`/guide/${g}`}><h3>{g}</h3><p>{zh ? '阅读' : 'Read'}</p></Link>)}</div></div></section>
    {groups.map((g) => <section key={g} className="kern-panel"><div className="kern-panel__head"><h2 className="kern-panel__title">{g}</h2><StatusTag>{registry.filter((r) => r.category === g).length}</StatusTag></div><div className="kern-panel__body"><div className="kern-cards">{registry.filter((r) => r.category === g).map((r) => <Link key={r.slug} className="kern-card" to={`/guide/components/${r.slug}`}><h3>{zh ? r.name.zh : r.name.en}</h3><p>{r.slug}</p></Link>)}</div></div></section>)}
  </div>
}
