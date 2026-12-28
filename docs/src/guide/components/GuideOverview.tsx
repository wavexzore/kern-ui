import { Link } from 'react-router-dom'
import { Compass, FormInput, Layers, LayoutPanelLeft, MessageSquare, MousePointerClick, Table2 } from 'lucide-react'
import { useKern } from '@wavexzore/kern-ui'
import { registry } from '@wavexzore/kern-ui/registry'

const categories = [
  { id: 'action', zh: '操作', en: 'Action', Icon: MousePointerClick },
  { id: 'form', zh: '表单', en: 'Form', Icon: FormInput },
  { id: 'layout', zh: '布局', en: 'Layout', Icon: LayoutPanelLeft },
  { id: 'data', zh: '数据', en: 'Data', Icon: Table2 },
  { id: 'feedback', zh: '反馈', en: 'Feedback', Icon: MessageSquare },
  { id: 'overlay', zh: '浮层', en: 'Overlay', Icon: Layers },
  { id: 'navigation', zh: '导航', en: 'Navigation', Icon: Compass },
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

export function GuideOverview() {
  const { locale } = useKern()
  const zh = locale.startsWith('zh')
  return (
    <div className="kern-content kern-overview">
      <h1>{zh ? '组件总览' : 'Component overview'}</h1>
      <p className="kern-overview__lead">{zh ? '34 个 P0 组件，按职责分组。每个组件都有双语文档、可运行 demo、API 契约与可访问性验收。' : '34 P0 components grouped by role, each with bilingual docs, live demos, API contracts, and a11y checks.'}</p>

      <section className="kern-overview__guides">
        <h2>{zh ? '指南' : 'Guide'}</h2>
        <div className="kern-overview__guide-grid">
          {guides.map(([slug, zhLabel, enLabel]) => <Link key={slug} to={`/guide/${slug}`}>{zh ? zhLabel : enLabel}</Link>)}
        </div>
      </section>

      {categories.map(({ id, zh: zhLabel, en: enLabel, Icon }) => {
        const children = registry.filter((e) => e.category === id)
        if (!children.length) return null
        return (
          <section className="kern-overview__group" key={id}>
            <div className="kern-overview__group-head"><h2>{zh ? zhLabel : enLabel}</h2><span>{children.length}</span></div>
            <div className="kern-overview__grid">
              {children.map((e) => (
                <Link className="kern-overview__card" key={e.slug} to={`/guide/components/${e.slug}`}>
                  <Icon size={18} aria-hidden="true" />
                  <span>{zh ? e.name.zh : e.name.en}</span>
                  <code>{e.slug}</code>
                </Link>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
