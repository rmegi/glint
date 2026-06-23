import type { HTMLAttributes } from 'react'
import { cn } from '../../../lib/cn'

type CardTone = 'default' | 'strong'

type CardProps = HTMLAttributes<HTMLDivElement> & {
  tone?: CardTone
}

export const Card = ({ tone = 'default', className = '', ...props }: CardProps) => (
  <div className={cn(tone === 'strong' ? 'ui-card-strong' : 'ui-card', className)} {...props} />
)
