import * as CheckBoxPrimitive from '@radix-ui/react-checkbox'
import { Check, Minus } from 'lucide-react'
import type { ReactNode } from 'react'
import { useControllable } from '../lib/use-controllable'

export type CheckBoxProps = {
  checked?: boolean; defaultChecked?: boolean; indeterminate?: boolean
  onCheckedChange?: (v: boolean) => void; disabled?: boolean; id?: string
  'aria-label'?: string; children?: ReactNode
}
export function CheckBox({ checked, defaultChecked = false, indeterminate, onCheckedChange, children, ...rest }: CheckBoxProps) {
  const [v, setV] = useControllable(checked, defaultChecked, onCheckedChange)
  const state = indeterminate ? 'indeterminate' : v
  return (
    <label className="kern-check-box">
      <CheckBoxPrimitive.Root className="kern-check-box__box" checked={state} onCheckedChange={(n) => setV(n === true)} {...rest}>
        <CheckBoxPrimitive.Indicator>{state === 'indeterminate' ? <Minus size={11} /> : <Check size={11} />}</CheckBoxPrimitive.Indicator>
      </CheckBoxPrimitive.Root>
      {children}
    </label>
  )
}
