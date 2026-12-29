import { ChevronDown } from 'lucide-react'
import { cloneElement, isValidElement, type ReactElement } from 'react'
import { useOverlay } from '../lib/overlay/use-overlay'
import { ensureOverlayRoot } from '../lib/overlay/overlay-root'
import { Tree, type TreeNode } from './tree'

export type TreeSelectProps = {
  nodes: TreeNode[]; label: string; placeholder?: string; value?: string
  onValueChange?: (id: string) => void; disabled?: boolean; invalid?: boolean
}
export function TreeSelect({ nodes, label, placeholder, value, onValueChange, disabled, invalid }: TreeSelectProps) {
  const ov = useOverlay({ tier: 'popover', role: 'dialog', label, width: 'anchor', offset: 4, disabled })
  const { Root, Trigger, Surface } = ov.adapter
  const Portal = ov.adapter.Portal!
  const host = ensureOverlayRoot()
  const find = (list: TreeNode[]): string | undefined => {
    for (const n of list) {
      if (n.id === value) return n.label
      const child = n.children ? find(n.children) : undefined
      if (child) return child
    }
    return undefined
  }
  const selectedLabel = value ? find(nodes) : undefined
  const trigger: ReactElement = <button type="button" className="kern-trigger" data-variant="default" data-invalid={invalid || undefined} aria-label={label} disabled={disabled}>{selectedLabel ?? placeholder ?? '选择'}<ChevronDown size={14} /></button>
  const child = isValidElement(trigger) ? cloneElement(trigger as ReactElement<Record<string, unknown>>, { ...ov.triggerProps, ref: ov.triggerRef }) : trigger
  return (
    <Root open={ov.open} onOpenChange={(v: boolean) => (v ? ov.show('trigger') : ov.hide('program'))}>
      <Trigger asChild>{child}</Trigger>
      <Portal container={host ?? undefined}>
        <Surface ref={ov.surfaceRef} dto={ov.dto} z={ov.z} a11y={ov.a11y} dismissible={ov.dismissible} onEscape={ov.onEscape} onOutside={ov.onOutside} className="kern-popover kern-popover--trigger kern-popover--scroll" style={{ zIndex: ov.z }}>
          <Tree nodes={nodes} label={label} selected={value} onSelect={(id) => { onValueChange?.(id); ov.hide('select') }} />
        </Surface>
      </Portal>
    </Root>
  )
}
