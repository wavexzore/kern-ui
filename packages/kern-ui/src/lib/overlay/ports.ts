import type { ComponentType, ReactNode, Ref } from 'react'

export type OverlayTier = 'hint' | 'popover' | 'menu' | 'select' | 'modal'
export type Side = 'top' | 'bottom' | 'start' | 'end'
export type Align = 'start' | 'center' | 'end'
export type Collision = 'flip-shift' | 'shift-only' | 'none'
export type OutsideReason = 'pointer' | 'focus-out' | 'scroll-out'
export type CloseReason = OutsideReason | 'escape' | 'select' | 'switch' | 'ancestor' | 'confirm' | 'program'
export type OpenReason = 'trigger' | 'hover' | 'program'
export type VirtualAnchor = { getBoundingClientRect(): DOMRect; contextElement?: HTMLElement }

export type BaseDTO = {
  side: Side; align: Align; offset: number; collision: Collision; collisionPadding: number
  modal: boolean; width: 'auto' | 'anchor'
  container?: HTMLElement
  role: 'tooltip' | 'dialog' | 'alertdialog' | 'menu' | 'listbox'
  label?: string
}
export type AnchoredDTO = BaseDTO & { tier: 'hint' | 'popover' | 'menu' | 'select'; anchor: HTMLElement | VirtualAnchor }
export type ModalDTO = BaseDTO & { tier: 'modal'; anchor?: HTMLElement }
export type OverlayDTO = AnchoredDTO | ModalDTO

export type TriggerA11y = {
  id?: string
  'aria-haspopup'?: 'dialog' | 'menu' | 'listbox'
  'aria-expanded'?: boolean
  'aria-controls'?: string
  'aria-describedby'?: string
}
export type SurfaceA11y = {
  id: string
  role: string
  'aria-label'?: string
  'aria-labelledby'?: string
  'aria-describedby'?: string
  'aria-modal'?: boolean
  'data-state': 'open' | 'closed'
}

export type SurfaceProps = {
  dto: OverlayDTO
  z: number
  a11y: SurfaceA11y
  dismissible: boolean
  onEscape(): void
  onOutside(reason: OutsideReason): void
  onPlaced(): void
  onOpenAutoFocus?(e: Event): void
  onMotionEnd(kind: 'enter' | 'exit'): void
  children: ReactNode
  ref?: Ref<HTMLElement>
  style?: React.CSSProperties
  className?: string
}

type AnyFC = ComponentType<any>

export interface TierAdapter {
  Root: AnyFC
  Trigger: AnyFC
  Anchor?: AnyFC
  Portal?: AnyFC
  Surface: AnyFC
  Item?: AnyFC
  Separator?: AnyFC
  Label?: AnyFC
  Group?: AnyFC
  Value?: AnyFC
  Icon?: AnyFC
  Viewport?: AnyFC
  ItemText?: AnyFC
  ItemIndicator?: AnyFC
}

export interface LayerPort {
  push(tier: OverlayTier): { z: number; dispose(): void }
}
