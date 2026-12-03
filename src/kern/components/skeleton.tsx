export type SkeletonProps = { lines?: number; width?: string; height?: string; round?: boolean }
export function Skeleton({ lines = 1, width = '100%', height = '12px', round }: SkeletonProps) {
  return <div aria-hidden="true">{Array.from({ length: lines }).map((_, i) => <div key={i} className="kern-skeleton" style={{ width, height, borderRadius: round ? '50%' : 0, margin: i ? '6px 0 0' : 0 }} />)}</div>
}
