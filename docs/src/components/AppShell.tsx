import { Menu, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Trigger, CommandPalette, ComboBox, useKern, type PaletteItem } from '@wavexzore/kern-ui'
import { pageRoutes } from '@/routes/pages'

type Label = { zh: string; en: string }
const nav: Array<{ group: Label; items: Array<[string, Label]> }> = [
  { group: { zh: '公开', en: 'Public' }, items: [['/', { zh: '首页', en: 'Home' }], ['/models', { zh: '模型', en: 'Models' }], ['/usage', { zh: '用量查询', en: 'Usage' }], ['/guide', { zh: '指南', en: 'Guide' }]] },
  { group: { zh: '租户', en: 'Tenant' }, items: [['/console', { zh: '总览', en: 'Overview' }], ['/console/member', { zh: '成员', en: 'Members' }], ['/console/api-keys', { zh: 'API Key', en: 'API Key' }], ['/console/settings', { zh: '设置', en: 'Settings' }]] },
  { group: { zh: '平台', en: 'Platform' }, items: [['/console/admin', { zh: '平台总览', en: 'Admin' }], ['/console/admin/tenants', { zh: '租户', en: 'Tenants' }], ['/console/admin/users', { zh: '用户', en: 'Users' }], ['/console/admin/config', { zh: '配置', en: 'Config' }]] },
]

export function AppShell() {
  const { locale, labels } = useKern()
  const zh = locale.startsWith('zh')
  const [open, setOpen] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const navigate = useNavigate()
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen((o) => !o) }
      if (e.key === 'Escape') setNavOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  const items: PaletteItem[] = pageRoutes.slice(0, 24).map(([path], i) => ({ id: `p${i}`, label: path === '/' ? (zh ? '首页' : 'Home') : path, group: zh ? '页面' : 'Pages', keywords: [path], onSelect: () => navigate(path) }))
  return (
    <div className="kern-shell">
      <div className="kern-scrim" aria-hidden="true" data-open={navOpen || undefined} onClick={() => setNavOpen(false)} />
      <aside className="kern-side" id="app-side" data-open={navOpen || undefined}>
        <div className="kern-side__brand">Kern</div>
        {nav.map((g) => <div key={g.group.zh}><div className="kern-side__group">{zh ? g.group.zh : g.group.en}</div>{g.items.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setNavOpen(false)}>{zh ? label.zh : label.en}</NavLink>)}</div>)}
        <div className="kern-side__group">{zh ? '文档' : 'Docs'}</div>
        <Link to="/guide/components" onClick={() => setNavOpen(false)}>{zh ? '组件指南' : 'Component guide'}</Link>
        <Link to="/guide/design-principles" onClick={() => setNavOpen(false)}>{zh ? '设计原则' : 'Design principles'}</Link>
        <Link to="/guide/accessibility" onClick={() => setNavOpen(false)}>{zh ? '可访问性' : 'Accessibility'}</Link>
      </aside>
      <div className="kern-main">
        <header className="kern-topbar">
          <Trigger variant="text" size="sm" aria-label={labels.menu} aria-expanded={navOpen} aria-controls="app-side" onClick={() => setNavOpen((v) => !v)}><Menu size={15} /></Trigger>
          <Trigger variant="default" size="sm" icon={<Search size={13} />} onClick={() => setOpen(true)}>⌘K</Trigger>
          <span className="kern-toolbar__spacer" />
          <div style={{ width: 120 }}><ComboBox aria-label="locale" value={locale} onValueChange={(v) => { document.documentElement.lang = v; localStorage.setItem('kern-locale', v); window.dispatchEvent(new Event('kern-locale')) }} options={[{ value: 'zh-CN', label: '中文' }, { value: 'en', label: 'English' }]} /></div>
        </header>
        <Outlet />
      </div>
      <CommandPalette open={open} onOpenChange={setOpen} label={zh ? '命令面板' : 'Command palette'} items={items} placeholder={zh ? '搜索页面…' : 'Search pages…'} />
    </div>
  )
}
