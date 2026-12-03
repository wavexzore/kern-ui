import type { ReactElement, ReactNode } from 'react'
import { useKern } from '../provider'
import { Skeleton } from './skeleton'

export type ChartFrameProps = {
  title: string; caption: string; summary: string; children: ReactElement
  legend?: ReactNode; loading?: boolean; empty?: boolean; height?: number
  threshold?: { value: number; label: string }
}
export function ChartFrame({ title, caption, summary, children, legend, loading, empty, height = 220, threshold }: ChartFrameProps) {
  const { labels } = useKern()
  return (
    <figure className="kern-chart">
      <figcaption><div className="kern-chart__head"><h3 className="kern-chart__title">{title}</h3>{legend}</div><p className="kern-chart__summary">{summary}</p></figcaption>
      <div className="kern-chart__body" style={{ height }}>
        {loading ? <Skeleton lines={4} height="24px" /> : empty ? <p className="kern-form-field__hint">{summary}</p> : children}
      </div>
      {threshold ? <p className="kern-chart__threshold">{labels.threshold(threshold.label, threshold.value)}</p> : null}
      <span className="kern-sr-only">{caption}</span>
    </figure>
  )
}
