import type { ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
}

const variantClassMap: Record<ButtonVariant, string> = {
  primary:
    'border border-sky-500/70 bg-gradient-to-br from-sky-400 via-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/25 hover:brightness-105',
  secondary:
    'border border-white/40 bg-white/55 text-slate-800 hover:bg-white/70 dark:border-white/20 dark:bg-slate-900/45 dark:text-slate-100 dark:hover:bg-slate-800/55',
  ghost:
    'border border-transparent bg-transparent text-slate-600 hover:border-white/35 hover:bg-white/45 dark:text-slate-300 dark:hover:border-white/15 dark:hover:bg-slate-800/45',
}

export const Button = ({ variant = 'secondary', className = '', type = 'button', ...props }: ButtonProps) => (
  <button
    className={`inline-flex w-fit items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 ${variantClassMap[variant]} ${className}`.trim()}
    type={type}
    {...props}
  />
)
