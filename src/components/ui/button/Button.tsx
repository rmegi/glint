import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../../../lib/cn'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

const variantClassMap: Record<ButtonVariant, string> = {
  primary: 'ui-button-primary',
  secondary: 'ui-button-secondary',
  ghost: 'ui-button-ghost',
}

const sizeClassMap: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-2.5 text-base',
}

export const Button = ({ variant = 'secondary', size = 'md', className = '', type = 'button', ...props }: ButtonProps) => (
  <button
    className={cn('ui-button inline-flex w-fit items-center justify-center', sizeClassMap[size], variantClassMap[variant], className)}
    type={type}
    {...props}
  />
)
