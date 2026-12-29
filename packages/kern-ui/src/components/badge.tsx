import type { ReactNode } from 'react'

export type BadgeProps = { count?: number; max?: number; dot?: boolean; tone?: 'neutral' | 'accent' | 'danger' | 'success'; children?: ReactNode; label?: string }
export function Badge({ count, max = 99, dot, tone = 'neutral', children, label }: BadgeProps) {
  const overflow = typeof count === 'number' && count > max
  const text = dot ? '' : overflow ? `${max}+` : count
  const name = label ?? (dot ? '有新内容' : typeof count === 'number' ? `${count} 条` : undefined)
  const badge = <span className="kern-badge" data-tone={tone} data-dot={dot ? '' : undefined} aria-hidden={children ? true : undefined} aria-label={children ? undefined : name}>{text}</span>
  if (!children) return <span className="kern-badge__standalone" aria-label={name}>{badge}</span>
  return <span className="kern-badge__wrap">{children}{badge}</span>
}
