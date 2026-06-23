import type { HTMLAttributes } from 'react'
import { cn } from '../../../lib/cn'

type BadgeVariant = 'subtle' | 'accent' | 'outline'

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant
}

const variantClassMap: Record<BadgeVariant, string> = {
  subtle: 'ui-pill px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground',
  accent:
    'rounded-full border border-[color:color-mix(in_srgb,var(--accent)_30%,transparent)] bg-[color:color-mix(in_srgb,var(--accent)_12%,transparent)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-accent',
  outline: 'rounded-full border border-divider bg-transparent px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground',
}

export const Badge = ({ variant = 'subtle', className = '', ...props }: BadgeProps) => (
  <span className={cn('inline-flex items-center gap-1', variantClassMap[variant], className)} {...props} />
)
