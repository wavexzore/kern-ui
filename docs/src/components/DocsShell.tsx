import { Github, Menu, Search, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { CommandPalette, ComboBox, Trigger, useKern, type PaletteItem } from '@wavexzore/kern-ui'
import { registry } from '@wavexzore/kern-ui/registry'

const categories = [
  { id: 'action', zh: '操作', en: 'Action' },
  { id: 'form', zh: '表单', en: 'Form' },
  { id: 'layout', zh: '布局', en: 'Layout' },
  { id: 'data', zh: '数据', en: 'Data' },
  { id: 'feedback', zh: '反馈', en: 'Feedback' },
  { id: 'overlay', zh: '浮层', en: 'Overlay' },
  { id: 'navigation', zh: '导航', en: 'Navigation' },
] as const

const guides = [
  ['design-principles', '设计原则', 'Design principles'],
  ['tokens', '设计变量', 'Tokens'],
  ['typography-density', '排版与密度', 'Typography & density'],
  ['quick-start', '快速开始', 'Quick start'],
  ['forms', '表单', 'Forms'],
  ['data-table', '数据表格', 'Data tables'],
  ['overlays-toast', '浮层与提示', 'Overlays & toasts'],
  ['accessibility', '可访问性', 'Accessibility'],
  ['i18n', '国际化', 'i18n'],
  ['testing', '测试', 'Testing'],
  ['contributing', '贡献指南', 'Contributing'],
] as const

export function DocsShell() {
  const { locale, labels } = useKern()
  const zh = locale.startsWith('zh')
  const navigate = useNavigate()
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [navOpen, setNavOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearchOpen((o) => !o) }
      if (e.key === 'Escape') setNavOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const items = useMemo<PaletteItem[]>(() => [
    { id: 'home', label: zh ? '首页' : 'Home', group: zh ? '页面' : 'Pages', keywords: ['home'], onSelect: () => navigate('/') },
    ...guides.map(([slug, zhLabel, enLabel]) => ({ id: `g-${slug}`, label: zh ? zhLabel : enLabel, group: zh ? '指南' : 'Guides', keywords: [slug], onSelect: () => navigate(`/guide/${slug}`) })),
    ...registry.map((e) => ({ id: `c-${e.slug}`, label: zh ? e.name.zh : e.name.en, group: categories.find((c) => c.id === e.category)?.[zh ? 'zh' : 'en'] ?? '', keywords: [e.slug], onSelect: () => navigate(`/guide/components/${e.slug}`) })),
  ], [navigate, zh])

  return (
    <div className="kern-docs">
      <header className="kern-docs__header">
        <Trigger variant="text" size="sm" className="kern-docs__menu" aria-label={labels.menu} aria-expanded={navOpen} aria-controls="docs-side" onClick={() => setNavOpen((v) => !v)}><Menu size={17} /></Trigger>
        <Link className="kern-docs__brand" to="/">
          <span className="kern-docs__mark" aria-hidden="true">K</span>
          <span>Kern UI</span>
          <span className="kern-docs__version">0.1.0</span>
        </Link>
        <Trigger variant="default" size="sm" className="kern-docs__search" icon={<Search size={13} />} onClick={() => setSearchOpen(true)}>
          {zh ? '搜索' : 'Search'}<kbd>⌘K</kbd>
        </Trigger>
        <nav className="kern-docs__nav" aria-label={zh ? '主导航' : 'Main'}>
          <NavLink to="/guide" end>{zh ? '指南' : 'Guide'}</NavLink>
          <NavLink to="/guide/components">{zh ? '组件' : 'Components'}</NavLink>
          <NavLink to="/console">{zh ? '示例' : 'Examples'}</NavLink>
        </nav>
        <span className="kern-docs__spacer" />
        <div className="kern-docs__locale">
          <ComboBox aria-label="locale" value={locale} onValueChange={(v) => { document.documentElement.lang = v; localStorage.setItem('kern-locale', v); window.dispatchEvent(new Event('kern-locale')) }} options={[{ value: 'zh-CN', label: '中文' }, { value: 'en', label: 'English' }]} />
        </div>
        <a className="kern-docs__github" href="https://github.com/" target="_blank" rel="noreferrer noopener" aria-label="GitHub"><Github size={18} /></a>
      </header>

      <div className="kern-docs__layout" data-home={isHome || undefined}>
        {!isHome ? (
          <aside className="kern-docs__side" data-open={navOpen || undefined} id="docs-side">
            <div className="kern-docs__side-head">
              <strong>{zh ? 'Kern UI' : 'Kern UI'}</strong>
              <Trigger variant="text" size="sm" className="kern-docs__side-close" aria-label={labels.close} onClick={() => setNavOpen(false)}><X size={16} /></Trigger>
            </div>
            <p className="kern-docs__side-note">{zh ? '面向控制台的高密度 React 组件库。' : 'A dense React component library for consoles.'}</p>
            <nav aria-label={zh ? '文档目录' : 'Docs'} onClick={() => setNavOpen(false)}>
              <div className="kern-docs__group">
                <span className="kern-docs__group-title">{zh ? '指南' : 'Guide'}</span>
                {guides.map(([slug, zhLabel, enLabel]) => <NavLink key={slug} to={`/guide/${slug}`}>{zh ? zhLabel : enLabel}</NavLink>)}
              </div>
              <NavLink className="kern-docs__overview" to="/guide/components">{zh ? '组件总览' : 'Component overview'}</NavLink>
              {categories.map((c) => {
                const children = registry.filter((e) => e.category === c.id)
                if (!children.length) return null
                return (
                  <div className="kern-docs__group" key={c.id}>
                    <span className="kern-docs__group-title">{zh ? c.zh : c.en}</span>
                    {children.map((e) => <NavLink key={e.slug} to={`/guide/components/${e.slug}`}>{zh ? e.name.zh : e.name.en}</NavLink>)}
                  </div>
                )
              })}
            </nav>
          </aside>
        ) : null}
        <div className="kern-docs__main">
          <Outlet />
          <footer className="kern-docs__footer">
            <span>{zh ? 'Kern UI · 面向控制台的高密度组件库' : 'Kern UI · A dense component library for consoles'}</span>
            <span className="kern-docs__footer-links"><Link to="/guide/design-principles">{zh ? '设计原则' : 'Design principles'}</Link><Link to="/guide/accessibility">{zh ? '可访问性' : 'Accessibility'}</Link><Link to="/guide/contributing">{zh ? '贡献指南' : 'Contributing'}</Link></span>
          </footer>
        </div>
      </div>

      <div className="kern-docs__scrim" data-open={navOpen || undefined} aria-hidden="true" onClick={() => setNavOpen(false)} />
      <CommandPalette open={searchOpen} onOpenChange={setSearchOpen} label={zh ? '搜索文档' : 'Search docs'} items={items} placeholder={zh ? '搜索组件或指南…' : 'Search components or guides…'} />
    </div>
  )
}
