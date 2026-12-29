import type { ReactNode } from 'react'

export type DividerProps = { orientation?: 'horizontal' | 'vertical'; children?: ReactNode; tone?: 'default' | 'strong' }
export function Divider({ orientation = 'horizontal', children, tone = 'default' }: DividerProps) {
  if (orientation === 'vertical') return <span className="kern-divider kern-divider--vertical" data-tone={tone} role="separator" aria-orientation="vertical" />
  return (
    <div className="kern-divider" data-tone={tone} role="separator">
      {children ? <span className="kern-divider__label">{children}</span> : null}
    </div>
  )
}
