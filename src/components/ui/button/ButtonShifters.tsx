import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../../../lib/cn'

type ButtonVariantShifters = 'primary' | 'secondary' | 'ghost'
type ButtonSizeShifters = 'sm' | 'md' | 'lg'

type ButtonShiftersProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariantShifters
  size?: ButtonSizeShifters
}

const variantClassMap: Record<ButtonVariantShifters, string> = {
  primary: 'shifters-button shifters-button-primary',
  secondary: 'shifters-button shifters-button-secondary',
  ghost: 'shifters-button shifters-button-ghost',
}

const sizeClassMap: Record<ButtonSizeShifters, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-2.5 text-base',
}

export const ButtonShifters = ({
  variant = 'secondary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}: ButtonShiftersProps) => (
  <button
    className={cn('inline-flex w-fit items-center justify-center gap-2 font-medium', variantClassMap[variant], sizeClassMap[size], className)}
    type={type}
    {...props}
  />
)
