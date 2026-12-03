import * as ToggleSwitchPrimitive from '@radix-ui/react-switch'
import { useControllable } from '../lib/use-controllable'

export type ToggleSwitchProps = {
  checked?: boolean; defaultChecked?: boolean; onCheckedChange?: (v: boolean) => void
  disabled?: boolean; loading?: boolean; 'aria-label'?: string; id?: string
}
export function ToggleSwitch({ checked, defaultChecked = false, onCheckedChange, loading, disabled, ...rest }: ToggleSwitchProps) {
  const [v, setV] = useControllable(checked, defaultChecked, onCheckedChange)
  return (
    <ToggleSwitchPrimitive.Root className="kern-toggle-switch" checked={v} onCheckedChange={setV} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
      <ToggleSwitchPrimitive.Thumb className="kern-toggle-switch__thumb" />
    </ToggleSwitchPrimitive.Root>
  )
}
