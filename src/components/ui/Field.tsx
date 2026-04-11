import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
}

type TextareaFieldProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string
}

const labelClass = 'text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400'
const inputClass =
  'w-full rounded-xl border border-[rgba(233,214,202,0.45)] bg-[rgba(247,238,232,0.46)] px-3 py-2 text-sm text-[rgba(71,54,48,0.88)] outline-none transition-all duration-200 placeholder:text-[rgba(109,88,80,0.65)] focus:border-[rgba(218,183,164,0.72)] focus:ring-2 focus:ring-[rgba(218,183,164,0.28)] dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(36,42,50,0.62)] dark:text-[rgba(233,239,246,0.9)] dark:placeholder:text-[rgba(173,185,199,0.62)] dark:focus:ring-[rgba(124,152,181,0.32)]'

export const InputField = ({ label, className = '', ...props }: InputFieldProps) => (
  <label className="grid gap-1.5">
    <span className={labelClass}>{label}</span>
    <input className={`${inputClass} ${className}`.trim()} {...props} />
  </label>
)

export const TextareaField = ({ label, className = '', ...props }: TextareaFieldProps) => (
  <label className="grid gap-1.5">
    <span className={labelClass}>{label}</span>
    <textarea className={`${inputClass} min-h-[110px] resize-y ${className}`.trim()} {...props} />
  </label>
)
