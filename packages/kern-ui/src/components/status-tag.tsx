import type { ReactNode } from 'react'
export type StatusTagProps = { tone?: 'neutral' | 'strong' | 'outline' | 'danger' | 'warn' | 'info' | 'ok'; children: ReactNode }
export function StatusTag({ tone = 'neutral', children }: StatusTagProps) { return <span className="kern-status-tag" data-tone={tone}>{children}</span> }
