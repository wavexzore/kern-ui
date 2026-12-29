import type { ReactNode } from 'react'

export type WatermarkProps = { text: string; children: ReactNode; opacity?: number; gap?: number }
export function Watermark({ text, children, opacity = 0.08, gap = 160 }: WatermarkProps) {
  return (
    <div className="kern-watermark">
      <div className="kern-watermark__layer" aria-hidden="true" style={{ opacity, backgroundSize: `${gap}px ${gap}px`, backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${gap}' height='${gap}'><text x='12' y='${gap - 16}' fill='%23888' font-size='14' transform='rotate(-24 12 ${gap - 16})'>${text}</text></svg>`)}")` }} />
      <div className="kern-watermark__body">{children}</div>
    </div>
  )
}
