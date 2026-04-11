import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
}

type TextareaFieldProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string
}

const labelClass = 'text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400'
const inputClass =
  'w-full rounded-xl border border-white/40 bg-white/55 px-3 py-2 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-500/80 focus:border-sky-400/70 focus:ring-2 focus:ring-sky-300/40 dark:border-white/20 dark:bg-slate-900/45 dark:text-slate-100 dark:placeholder:text-slate-400/80 dark:focus:ring-sky-700/40'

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
