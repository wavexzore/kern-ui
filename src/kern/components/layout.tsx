import { useId, type ReactNode } from 'react'

export type PageHeaderProps = { kicker?: string; title: ReactNode; description?: ReactNode; actions?: ReactNode; headingLevel?: 'h1' | 'h2' }
export function PageHeader({ kicker, title, description, actions, headingLevel = 'h1' }: PageHeaderProps) {
  const H = headingLevel
  return (
    <header className="kern-page-header">
      <div>{kicker ? <div className="kern-page-header__kicker">{kicker}</div> : null}<H>{title}</H>{description ? <p className="kern-page-header__desc">{description}</p> : null}</div>
      {actions ? <div className="kern-page-header__actions">{actions}</div> : null}
    </header>
  )
}
export type ToolbarProps = { search?: ReactNode; filters?: ReactNode; actions?: ReactNode; columns?: ReactNode; refresh?: ReactNode; children?: ReactNode }
export function Toolbar({ search, filters, columns, refresh, actions, children }: ToolbarProps) {
  return <div className="kern-toolbar" role="toolbar">{search}{filters}{children}<span className="kern-toolbar__spacer" />{columns}{refresh}{actions}</div>
}
export type PanelProps = { title: ReactNode; description?: ReactNode; actions?: ReactNode; children: ReactNode; foot?: ReactNode; id?: string }
export function Panel({ title, description, actions, children, foot, id }: PanelProps) {
  const auto = useId().replace(/:/g, '')
  const titleId = `panel-${id ?? auto}-title`
  return (
    <section className="kern-panel" aria-labelledby={titleId}>
      <div className="kern-panel__head"><div><h2 className="kern-panel__title" id={titleId}>{title}</h2>{description ? <p className="kern-panel__desc">{description}</p> : null}</div>{actions}</div>
      <div className="kern-panel__body">{children}</div>
      {foot ? <div className="kern-panel__foot">{foot}</div> : null}
    </section>
  )
}
export type MetricProps = { label: string; value: ReactNode; note?: ReactNode; delta?: { value: number; dir: 'up' | 'down'; label: string }; tone?: 'neutral' | 'warn' | 'danger' }
export function Metric({ label, value, note, delta, tone = 'neutral' }: MetricProps) {
  return <div className="kern-metric" data-tone={tone}><span className="kern-metric__label">{label}</span><span className="kern-metric__value">{value ?? '—'}</span>{delta ? <span className="kern-metric__delta" aria-label={delta.label}>{delta.dir === 'up' ? '↑' : '↓'} {delta.value}%</span> : null}{note ? <span className="kern-metric__note">{note}</span> : null}</div>
}
