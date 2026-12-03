import * as RadioGroupPrimitive from '@radix-ui/react-radio-group'
import type { ReactNode } from 'react'
import { useControllable } from '../lib/use-controllable'

export type RadioGroupProps = {
  value?: string; defaultValue?: string; onValueChange?: (v: string) => void
  orientation?: 'horizontal' | 'vertical'; disabled?: boolean; 'aria-label'?: string
  children: ReactNode
}
export type RadioItemProps = { value: string; disabled?: boolean; children: ReactNode }
export function RadioGroup({ value, defaultValue = '', onValueChange, orientation = 'horizontal', children, ...rest }: RadioGroupProps) {
  const [v, setV] = useControllable(value, defaultValue, onValueChange)
  return <RadioGroupPrimitive.Root className="kern-radio-group" data-orientation={orientation} value={v} onValueChange={setV} orientation={orientation} {...rest}>{children}</RadioGroupPrimitive.Root>
}
export function RadioItem({ value, disabled, children }: RadioItemProps) {
  return (
    <label className="kern-check-box">
      <RadioGroupPrimitive.Item value={value} disabled={disabled} className="kern-check-box__box kern-radio__item">
        <RadioGroupPrimitive.Indicator className="kern-radio__indicator" />
      </RadioGroupPrimitive.Item>
      {children}
    </label>
  )
}
