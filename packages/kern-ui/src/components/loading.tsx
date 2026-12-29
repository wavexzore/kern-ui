export type LoadingProps = { label?: string; size?: 'sm' | 'md' | 'lg'; inline?: boolean }
export function Loading({ label = '加载中', size = 'md', inline }: LoadingProps) {
  return (
    <span className="kern-loading" data-size={size} data-inline={inline ? '' : undefined} role="status" aria-live="polite">
      <span className="kern-spinner" aria-hidden="true" />
      <span className="kern-loading__label">{label}</span>
    </span>
  )
}
