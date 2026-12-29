import * as ModalPrimitive from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { useEffect, useId, useState, type ReactNode } from 'react'
import { useInertRoot } from '../lib/use-inert-root'
import { useKern } from '../provider'
import { ensureOverlayRoot } from '../lib/overlay/overlay-root'
import { layerPort } from '../lib/overlay/layer'

export type ModalProps = {
  open: boolean; onOpenChange: (open: boolean) => void; kicker?: string; title: string
  description?: string; size?: 'md' | 'lg'; busy?: boolean; children: ReactNode; footer?: ReactNode
}
export function Modal({ open, onOpenChange, kicker, title, description, size = 'md', busy, children, footer }: ModalProps) {
  const auto = useId().replace(/:/g, '')
  const titleId = `modal-${auto}-title`; const descId = `modal-${auto}-desc`
  const { labels } = useKern()
  useInertRoot(open)
  const [z, setZ] = useState(0)
  useEffect(() => {
    if (!open) return
    const layer = layerPort.push('modal')
    // 层深只有挂载时才知道，一次提交内补齐 z 不构成循环
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setZ(layer.z)
    return () => layer.dispose()
  }, [open])
  return (
    <ModalPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <ModalPrimitive.Portal container={ensureOverlayRoot() ?? undefined}>
        <ModalPrimitive.Overlay className="kern-modal-overlay" style={{ zIndex: z }} onClick={() => { if (!busy) onOpenChange(false) }} />
        <ModalPrimitive.Content className="kern-modal" data-size={size} style={{ zIndex: z + 1 }} aria-labelledby={titleId} aria-describedby={description ? descId : undefined} onPointerDownOutside={(e) => { if (busy) e.preventDefault() }}>
          <div className="kern-modal__head">
            <div>{kicker ? <div className="kern-modal__kicker">{kicker}</div> : null}<ModalPrimitive.Title className="kern-modal__title" id={titleId}>{title}</ModalPrimitive.Title>{description ? <ModalPrimitive.Description className="kern-modal__desc" id={descId}>{description}</ModalPrimitive.Description> : null}</div>
            <ModalPrimitive.Close asChild><button type="button" className="kern-trigger" data-variant="text" data-size="sm" aria-label={labels.close}><X size={16} /></button></ModalPrimitive.Close>
          </div>
          <div className="kern-modal__body">{children}</div>
          {footer ? <div className="kern-modal__foot">{footer}</div> : null}
        </ModalPrimitive.Content>
      </ModalPrimitive.Portal>
    </ModalPrimitive.Root>
  )
}
