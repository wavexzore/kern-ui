import type { OverlayDTO } from '../ports'

export type OverlayContext<T> = { dto: OverlayDTO; items: T[]; labels: Record<string, { text: string; mask?: boolean }> }
export type Middleware<T> = (ctx: OverlayContext<T>, next: (c: OverlayContext<T>) => OverlayContext<T>) => OverlayContext<T>

export function compose<T>(...list: Array<Middleware<T>>) {
  return (ctx: OverlayContext<T>) => {
    let current = ctx
    for (const mw of list) current = mw(current, (c) => c)
    return current
  }
}

export function withPermission<T extends { visible?: boolean; disabledReason?: string }>(): Middleware<T> {
  return (ctx, next) => next({ ...ctx, items: ctx.items.filter((i) => i.visible !== false) })
}

export function withRedaction<T>(): Middleware<T> {
  return (ctx, next) => next({
    ...ctx,
    labels: Object.fromEntries(Object.entries(ctx.labels).map(([k, v]) => [k, v.mask ? { ...v, text: '••••' } : v])),
  })
}
