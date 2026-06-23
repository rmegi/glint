import type { HTMLAttributes } from 'react'
import { cn } from '../../../lib/cn'

type CardToneShifters = 'default' | 'strong'

type CardShiftersProps = HTMLAttributes<HTMLDivElement> & {
  tone?: CardToneShifters
}

export const CardShifters = ({ tone = 'default', className = '', ...props }: CardShiftersProps) => (
  <div className={cn(tone === 'strong' ? 'shifters-card shifters-card-strong' : 'shifters-card', className)} {...props} />
)
