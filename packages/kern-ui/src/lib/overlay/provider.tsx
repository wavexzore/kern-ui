import * as Direction from '@radix-ui/react-direction'
import { createContext, useContext, type ReactNode } from 'react'
import { useKern } from '../../provider'
import { TooltipProvider } from './adapters/radix/tooltip'
import type { CloseReason, OverlayTier } from './ports'

export type OverlayEvent = { type: 'open' | 'close'; tier: OverlayTier; reason?: string; durationMs?: number }
const EventCtx = createContext<((e: OverlayEvent) => void) | null>(null)
const PresentCtx = createContext(false)
export function useOverlayProviderPresent() { return useContext(PresentCtx) }

export function useOverlayEvent() { return useContext(EventCtx) }

export function OverlayProvider({ onEvent, children }: { onEvent?: (e: OverlayEvent) => void; children: ReactNode }) {
  const { dir } = useKern()
  return (
    <PresentCtx.Provider value={true}>
    <EventCtx.Provider value={onEvent ?? null}>
      <Direction.DirectionProvider dir={dir}>
        <TooltipProvider delayDuration={400} skipDelayDuration={300}>
          {children}
        </TooltipProvider>
      </Direction.DirectionProvider>
    </EventCtx.Provider>
    </PresentCtx.Provider>
  )
}

export type { CloseReason }
