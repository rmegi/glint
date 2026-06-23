import type { HTMLAttributes } from 'react'
import { cn } from '../../../lib/cn'

type BadgeVariantShifters = 'subtle' | 'accent' | 'outline'

type BadgeShiftersProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariantShifters
}

const variantClassMap: Record<BadgeVariantShifters, string> = {
  subtle: 'shifters-badge shifters-badge-subtle',
  accent: 'shifters-badge shifters-badge-accent',
  outline: 'shifters-badge shifters-badge-outline',
}

export const BadgeShifters = ({ variant = 'subtle', className = '', ...props }: BadgeShiftersProps) => (
  <span className={cn('inline-flex items-center gap-1', variantClassMap[variant], className)} {...props} />
)
