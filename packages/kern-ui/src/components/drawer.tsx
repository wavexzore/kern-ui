import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { useEffect, useId, useState, type ReactNode } from 'react'
import { useKern } from '../provider'
import { useInertRoot } from '../lib/use-inert-root'
import { ensureOverlayRoot } from '../lib/overlay/overlay-root'
import { layerPort } from '../lib/overlay/layer'

export type DrawerProps = { open: boolean; onOpenChange: (open: boolean) => void; title: string; description?: string; side?: 'end' | 'start'; size?: 'md' | 'lg'; busy?: boolean; children: ReactNode; footer?: ReactNode }
export function Drawer({ open, onOpenChange, title, description, side = 'end', size = 'md', busy, children, footer }: DrawerProps) {
  useInertRoot(open)
  const { labels } = useKern()
  const uid = useId().replace(/:/g, '')
  const titleId = `drawer-${uid}-title`
  const [z, setZ] = useState(0)
  useEffect(() => {
    if (!open) return
    const layer = layerPort.push('modal')
    // eslint-disable-next-line react-hooks/set-state-in-effect
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setZ(layer.z)
    return () => layer.dispose()
  }, [open])
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal container={ensureOverlayRoot() ?? undefined}>
        <Dialog.Overlay className="kern-drawer-overlay" style={{ zIndex: z }} onClick={() => { if (!busy) onOpenChange(false) }} />
        <Dialog.Content className="kern-drawer" data-side={side} data-size={size} aria-labelledby={titleId} style={{ zIndex: z + 1 }} onPointerDownOutside={(e) => { if (busy) e.preventDefault() }}>
          <div className="kern-drawer__head">
            <Dialog.Title className="kern-drawer__title" id={titleId}>{title}</Dialog.Title>
            <Dialog.Close asChild><button type="button" className="kern-trigger" data-variant="text" data-size="sm" aria-label={labels.close}><X size={16} /></button></Dialog.Close>
          </div>
          {description ? <Dialog.Description className="kern-drawer__desc">{description}</Dialog.Description> : null}
          <div className="kern-drawer__body">{children}</div>
          {footer ? <div className="kern-drawer__foot">{footer}</div> : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
