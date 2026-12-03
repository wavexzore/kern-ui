import * as TabSetPrimitive from '@radix-ui/react-tabs'
import type { ReactNode } from 'react'
import { useControllable } from '../lib/use-controllable'

export type TabSetProps = {
  variant?: 'underline' | 'segmented'; value?: string; defaultValue?: string
  onValueChange?: (v: string) => void; items: Array<{ value: string; label: ReactNode; content: ReactNode; badge?: ReactNode }>
  keepMounted?: boolean; ariaLabel: string
}
export function TabSet({ variant = 'underline', value, defaultValue, onValueChange, items, keepMounted, ariaLabel }: TabSetProps) {
  const [v, setV] = useControllable(value, defaultValue ?? items[0]?.value ?? '', onValueChange)
  return (
    <TabSetPrimitive.Root value={v} onValueChange={setV}>
      <TabSetPrimitive.List className="kern-tab-set__list" data-variant={variant} aria-label={ariaLabel}>
        {items.map((i) => <TabSetPrimitive.Trigger key={i.value} value={i.value} className="kern-tab-set__tab">{i.label}{i.badge}</TabSetPrimitive.Trigger>)}
      </TabSetPrimitive.List>
      {items.map((i) => <TabSetPrimitive.Content key={i.value} value={i.value} forceMount={keepMounted ? true : undefined} hidden={keepMounted && v !== i.value}>{i.content}</TabSetPrimitive.Content>)}
    </TabSetPrimitive.Root>
  )
}
