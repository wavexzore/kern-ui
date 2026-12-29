export type StepItem = { id: string; title: string; description?: string }
export type StepsProps = { items: StepItem[]; current: number; label: string; tone?: 'default' | 'danger' }
export function Steps({ items, current, label, tone = 'default' }: StepsProps) {
  return (
    <ol className="kern-steps" data-tone={tone} aria-label={label}>
      {items.map((item, i) => {
        const state = i < current ? 'done' : i === current ? 'current' : 'todo'
        return (
          <li key={item.id} className="kern-steps__item" data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
            <span className="kern-steps__index" aria-hidden="true">{state === 'done' ? '✓' : i + 1}</span>
            <span className="kern-steps__body">
              <span className="kern-steps__title">{item.title}</span>
              {item.description ? <span className="kern-steps__desc">{item.description}</span> : null}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
