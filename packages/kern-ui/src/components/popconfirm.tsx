import { cloneElement, isValidElement, useId, type ReactElement } from 'react'
import { useOverlay } from '../lib/overlay/use-overlay'
import { OverlayBoundary } from '../lib/overlay/boundary'
import { useAsyncConfirm } from '../lib/confirm-core'
import { ensureOverlayRoot } from '../lib/overlay/overlay-root'
import { useKern } from '../provider'
import type { Align, Side } from '../lib/overlay/ports'
import { Trigger } from './trigger'

export type PopconfirmProps = {
  trigger: ReactElement
  title: string
  description?: string
  confirmText?: string
  cancelText?: string
  tone?: 'default' | 'danger'
  onConfirm?: () => void | Promise<void>
  busy?: boolean
  disabled?: boolean
  side?: Side
  align?: Align
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}
export function Popconfirm({
  trigger, title, description, confirmText, cancelText, tone = 'default', onConfirm,
  busy, disabled, side = 'bottom', align = 'start', open, defaultOpen, onOpenChange,
}: PopconfirmProps) {
  const { labels } = useKern()
  const uid = useId().replace(/:/g, '')
  const titleId = `pc-${uid}-title`
  const async = useAsyncConfirm(onConfirm)
  const ov = useOverlay({
    tier: 'popover', role: 'alertdialog', labelledBy: titleId, describedBy: description ? `${titleId}-desc` : undefined, side, align, offset: 6,
    modal: false, width: 'auto', disabled, busy: busy || async.busy, open, defaultOpen, onOpenChange,
  })
  const { Root, Trigger: RTrigger, Surface } = ov.adapter
  const Portal = ov.adapter.Portal!
  const host = ensureOverlayRoot()
  const child = isValidElement(trigger)
    ? cloneElement(trigger as ReactElement<Record<string, unknown>>, { ...ov.triggerProps, ref: ov.triggerRef })
    : trigger

  const cancel = () => ov.hide('escape')
  const confirm = async () => {
    const result = await async.run(labels.confirmFailed)
    if (result === true) ov.hide('confirm')
  }

  return (
    <Root open={ov.open} onOpenChange={(v: boolean) => { if (v) ov.show('trigger'); else if (!busy && !async.busy) ov.hide('program') }}>
      <RTrigger asChild>{child}</RTrigger>
      <Portal container={host ?? undefined}>
        <Surface
            ref={ov.surfaceRef} dto={ov.dto} z={ov.z} a11y={ov.a11y} dismissible={ov.dismissible}
            onEscape={cancel} onOutside={ov.onOutside} onPlaced={ov.onPlaced} onMotionEnd={() => undefined}
            className="kern-popconfirm" style={{ zIndex: ov.z }}
            onKeyDown={(e: React.KeyboardEvent) => {
              if (e.key !== 'Tab') return
              const root = ov.surfaceRef.current
              const first = root?.querySelector<HTMLElement>('[data-popconfirm="cancel"]')
              const last = root?.querySelector<HTMLElement>('[data-popconfirm="confirm"]')
              if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus() }
              else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus() }
            }}
            onOpenAutoFocus={(e: Event) => {
              e.preventDefault()
              const node = (ov.surfaceRef.current as HTMLElement | null)?.querySelector<HTMLElement>('[data-popconfirm="cancel"]')
              node?.focus()
            }}
          >
            <OverlayBoundary>
            <h3 className="kern-popconfirm__title" id={titleId}>{title}</h3>
            {description ? <p className="kern-popconfirm__desc" id={`${titleId}-desc`}>{description}</p> : null}
            {async.error ? <p className="kern-popconfirm__error" role="alert">{async.error}</p> : null}
            <div className="kern-popconfirm__actions">
              <Trigger variant="default" size="sm" data-popconfirm="cancel" onClick={cancel} disabled={busy || async.busy}>{cancelText ?? labels.cancel}</Trigger>
              <Trigger variant={tone === 'danger' ? 'danger' : 'primary'} size="sm" data-popconfirm="confirm" emphasis={tone === 'danger' ? 'solid' : undefined} loading={busy || async.busy} onClick={confirm}>{confirmText ?? labels.ok}</Trigger>
            </div>
            </OverlayBoundary>
          </Surface>
      </Portal>
    </Root>
  )
}
