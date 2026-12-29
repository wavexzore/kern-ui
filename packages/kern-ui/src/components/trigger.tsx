import { Slot } from '@radix-ui/react-slot'
import { useEffect, type ButtonHTMLAttributes, type ReactNode, type Ref } from 'react'
import { cn } from '../lib/cn'

export type TriggerBase = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  variant?: 'primary' | 'default' | 'text' | 'danger' | 'chip'
  size?: 'sm' | 'md' | 'lg'
  icon?: ReactNode
  loading?: boolean
  emphasis?: 'outline' | 'solid'
  asChild?: boolean
  ref?: Ref<HTMLButtonElement>
}
export type TriggerProps = TriggerBase & ({ children: ReactNode; 'aria-label'?: string } | { children?: never; 'aria-label': string })

export function Trigger({
  variant = 'primary', size = 'md', icon, loading, emphasis, asChild, className, children, disabled, type = 'button', ref, ...props
}: TriggerProps) {
  const Comp = asChild ? Slot : 'button'
  const iconOnly = children === undefined || children === null
  const hasLabel = Boolean(props['aria-label'])
  useEffect(() => {
    if (iconOnly && !hasLabel && !asChild) console.warn('[kern] Trigger without children needs aria-label')
  }, [iconOnly, hasLabel, asChild])
  return (
    <Comp
      ref={ref}
      type={type}
      className={cn('kern-trigger', className)}
      data-kern="trigger"
      data-variant={variant}
      data-size={size}
      data-emphasis={emphasis}
      data-icon-only={iconOnly ? '' : undefined}
      aria-busy={loading || undefined}
      disabled={disabled || loading || undefined}
      aria-disabled={asChild && (disabled || loading) ? true : undefined}
      {...props}
    >
      {asChild ? children : <>{loading ? <span className="kern-spinner" aria-hidden="true" /> : icon}{children}</>}
    </Comp>
  )
}
