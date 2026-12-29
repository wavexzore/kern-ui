import { ArrowRight, Accessibility, Boxes, BookOpen, Github, Layers, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Trigger, useKern } from '@wavexzore/kern-ui'

export function HomePage() {
  const { locale } = useKern()
  const zh = locale.startsWith('zh')
  return (
    <div className="kern-landing">
      <section className="kern-landing__hero">
        <p className="kern-landing__eyebrow">KERN UI · 0.1.0</p>
        <h1>Kern UI</h1>
        <p className="kern-landing__lead">{zh ? '面向控制台的高密度 React 组件库。' : 'A dense React component library for consoles.'}</p>
        <p className="kern-landing__sub">{zh ? '58 个组件 · 70 页文档 · 117 个可运行 demo · WCAG 2.2 AA。' : '58 components · 70 docs · 117 live demos · WCAG 2.2 AA.'}</p>
        <div className="kern-landing__cta">
          <Trigger size="lg" asChild><Link to="/guide/quick-start">{zh ? '快速开始' : 'Get started'}<ArrowRight size={15} /></Link></Trigger>
          <Trigger size="lg" variant="default" asChild><Link to="/guide/components">{zh ? '浏览组件' : 'Browse components'}</Link></Trigger>
        </div>

        <div className="kern-landing__mock" aria-hidden="true">
          <div className="kern-landing__window">
            <div className="kern-landing__chrome"><i /><i /><i /><span /></div>
            <div className="kern-landing__canvas">
              <div className="kern-landing__rail"><b /><b /><b /><b /><b /></div>
              <div className="kern-landing__pane">
                <div className="kern-landing__line kern-landing__line--title" />
                <div className="kern-landing__line" />
                <div className="kern-landing__cards"><b /><b /><b /></div>
                <svg viewBox="0 0 520 150" className="kern-landing__chart" preserveAspectRatio="none">
                  <path d="M0 112 C60 108 82 66 128 84 S210 128 260 88 332 40 380 70 458 96 520 44" fill="none" stroke="currentColor" strokeWidth="2.5" />
                  <path d="M0 122 C60 118 82 96 128 104 S210 140 260 110 332 76 380 96 458 112 520 82" fill="none" stroke="currentColor" strokeWidth="1.2" opacity=".35" />
                </svg>
              </div>
            </div>
          </div>
          <div className="kern-landing__float kern-landing__float--a"><span /><span /><span /></div>
          <div className="kern-landing__float kern-landing__float--b"><b /><i /><i /></div>
        </div>
      </section>

      <section className="kern-landing__features">
        <Link to="/guide" className="kern-landing__feature"><BookOpen size={20} /><h2>{zh ? '指南' : 'Guide'}</h2><p>{zh ? '设计原则、变量、排版密度与接入步骤。' : 'Principles, tokens, density, and adoption steps.'}</p><span>{zh ? '阅读指南' : 'Read guide'}<ArrowRight size={13} /></span></Link>
        <Link to="/guide/components" className="kern-landing__feature"><Boxes size={20} /><h2>{zh ? '组件' : 'Components'}</h2><p>{zh ? '从触发按钮到数据表格，全部带 demo、源码与 API。' : 'From triggers to record tables, all with demos, source, and API.'}</p><span>{zh ? '查看组件' : 'View components'}<ArrowRight size={13} /></span></Link>
        <Link to="/console" className="kern-landing__feature"><Layers size={20} /><h2>{zh ? '示例' : 'Examples'}</h2><p>{zh ? '65 个真实布局的样例页，覆盖公开、租户与平台。' : '65 layout fixtures across public, tenant, and platform.'}</p><span>{zh ? '打开示例' : 'Open examples'}<ArrowRight size={13} /></span></Link>
      </section>

      <section className="kern-landing__facts">
        <div><ShieldCheck size={18} /><strong>WCAG 2.2 AA</strong><span>{zh ? '102 页 axe 扫描通过' : '101 pages pass axe'}</span></div>
        <div><Accessibility size={18} /><strong>{zh ? '键盘与语义' : 'Keyboard & semantics'}</strong><span>{zh ? '每个交互件都有键位契约' : 'Every control has a key contract'}</span></div>
        <div><Github size={18} /><strong>{zh ? '单一实现层' : 'Single implementation'}</strong><span>{zh ? '页面只组合，不重写控件' : 'Pages compose, never rebuild'}</span></div>
      </section>
    </div>
  )
}
