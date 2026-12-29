import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { useControllable } from '../use-controllable'
import type { OverlayDTO, Align, CloseReason, OpenReason, OutsideReason, OverlayTier, Side, SurfaceA11y, VirtualAnchor } from './ports'
import { layerPort } from './layer'
import { resolvePolicy } from './policy'
import { MissingLabel } from './errors'

export type UseOverlayOptions = {
  tier: OverlayTier
  role: 'tooltip' | 'dialog' | 'alertdialog' | 'menu' | 'listbox'
  label?: string
  labelledBy?: string
  describedBy?: string
  side?: Side
  align?: Align
  offset?: number
  collision?: 'flip-shift' | 'shift-only' | 'none'
  collisionPadding?: number
  modal?: boolean
  width?: 'auto' | 'anchor'
  disabled?: boolean
  busy?: boolean
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  container?: HTMLElement
  onOpen?: (reason: OpenReason) => void
  onClose?: (reason: CloseReason) => void
}

export function useOverlay(options: UseOverlayOptions) {
  const {
    tier, role, label, labelledBy, describedBy, side = 'bottom', align = 'center',
    offset = 6, collision = 'flip-shift', collisionPadding = 8, modal = false,
    width = 'auto', disabled, busy, container, onOpen, onClose,
  } = options

  if ((role === 'dialog' || role === 'alertdialog' || role === 'listbox') && !label && !labelledBy) {
    throw new MissingLabel(role)
  }

  const [open, setOpen] = useControllable<boolean>(options.open, options.defaultOpen ?? false, options.onOpenChange)
  const [z, setZ] = useState(10)
  const [anchorOverride, setAnchorOverride] = useState<HTMLElement | VirtualAnchor | null>(null)
  const [triggerNode, setTriggerNode] = useState<HTMLElement | null>(null)
  const [suspended, setSuspended] = useState(false)
  const openRef = useRef(open)
  const surfaceRef = useRef<HTMLElement | null>(null)
  const layerRef = useRef<{ z: number; dispose(): void } | null>(null)
  const uid = useId().replace(/:/g, '')
  const triggerId = `ov-${uid}-trigger`
  const surfaceId = `ov-${uid}-surface`

  const { adapter } = resolvePolicy(tier)

  useEffect(() => { openRef.current = open }, [open])

  useEffect(() => {
    if (!open) return
    const layer = layerPort.push(tier)
    layerRef.current = layer
    // 层深只有挂载时才知道，一次提交内补齐 z 不构成循环
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setZ(layer.z)
    return () => { layer.dispose(); layerRef.current = null }
  }, [open, tier])

  const show = useCallback((reason: OpenReason = 'trigger') => {
    if (disabled || openRef.current) return
    openRef.current = true
    onOpen?.(reason)
    setOpen(true)
  }, [disabled, onOpen, setOpen])

  const hide = useCallback((reason: CloseReason = 'program') => {
    if (!openRef.current) return
    openRef.current = false
    onClose?.(reason)
    setOpen(false)
  }, [onClose, setOpen])

  const toggle = useCallback(() => { if (openRef.current) hide('program'); else show('trigger') }, [hide, show])
  const setAnchor = useCallback((a: HTMLElement | VirtualAnchor) => setAnchorOverride(a), [])
  const suspend = useCallback(() => setSuspended(true), [])
  const resume = useCallback(() => setSuspended(false), [])

  const anchor = anchorOverride ?? triggerNode ?? undefined
  const dismissible = !busy

  const triggerProps = {
    id: triggerId,
    'aria-haspopup': role === 'dialog' || role === 'alertdialog' ? 'dialog' as const : role === 'menu' ? 'menu' as const : role === 'listbox' ? 'listbox' as const : undefined,
    'aria-expanded': role === 'menu' || role === 'dialog' || role === 'alertdialog' || role === 'listbox' ? open : undefined,
    'aria-controls': open ? surfaceId : undefined,
    'aria-describedby': open ? (tier === 'hint' ? surfaceId : describedBy) : undefined,
  }

  const a11y: SurfaceA11y = {
    id: surfaceId,
    role,
    'aria-label': label,
    'aria-labelledby': labelledBy,
    'aria-describedby': describedBy,
    'aria-modal': role === 'alertdialog' && modal ? false : undefined,
    'data-state': open ? 'open' : 'closed',
  }

  const dto = {
    tier, anchor, side, align, offset, collision, collisionPadding, modal, width, role,
    label, container: container ?? undefined,
  } as unknown as OverlayDTO

  const dispose = useCallback(() => { layerRef.current?.dispose(); layerRef.current = null }, [])
  const onEscape = useCallback(() => hide('escape'), [hide])
  const onOutside = useCallback((reason: OutsideReason) => hide(reason), [hide])

  return useMemo(() => ({
    adapter, open, z, dto, a11y, triggerProps, triggerRef: setTriggerNode, surfaceRef, dismissible, suspended,
    show, hide, toggle, setAnchor, suspend, resume,
    dispose, onEscape, onOutside,
    onPlaced: () => undefined,
  }), [adapter, open, z, dto, a11y, triggerProps, setTriggerNode, surfaceRef, dismissible, suspended, show, hide, toggle, setAnchor, suspend, resume, dispose, onEscape, onOutside])
}
