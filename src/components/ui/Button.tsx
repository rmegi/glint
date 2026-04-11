import type { ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
}

const variantClassMap: Record<ButtonVariant, string> = {
  primary:
    'border border-[rgba(224,194,176,0.62)] bg-[linear-gradient(145deg,rgba(208,176,160,0.86),rgba(150,117,102,0.88))] text-[rgba(255,248,244,0.92)] shadow-[0_18px_34px_-20px_rgba(112,82,70,0.48)] hover:brightness-105 active:shadow-[inset_0_2px_6px_rgba(65,48,42,0.28)] dark:border-[rgba(186,198,212,0.32)] dark:bg-[linear-gradient(145deg,rgba(111,136,164,0.88),rgba(71,88,108,0.92))]',
  secondary:
    'border border-[rgba(233,214,202,0.45)] bg-[rgba(247,238,232,0.46)] text-[rgba(80,61,56,0.86)] hover:bg-[rgba(248,240,234,0.62)] dark:border-[rgba(176,187,201,0.26)] dark:bg-[rgba(37,43,51,0.64)] dark:text-[rgba(229,236,244,0.88)] dark:hover:bg-[rgba(56,64,75,0.74)]',
  ghost:
    'border border-transparent bg-transparent text-[rgba(96,75,68,0.78)] hover:border-[rgba(233,214,202,0.38)] hover:bg-[rgba(245,234,226,0.34)] dark:text-[rgba(197,208,220,0.74)] dark:hover:border-[rgba(173,184,197,0.24)] dark:hover:bg-[rgba(42,49,58,0.66)]',
}

export const Button = ({ variant = 'secondary', className = '', type = 'button', ...props }: ButtonProps) => (
  <button
    className={`inline-flex w-fit items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 ${variantClassMap[variant]} ${className}`.trim()}
    type={type}
    {...props}
  />
)
