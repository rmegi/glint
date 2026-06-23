import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { cn } from '../../../lib/cn'

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
}

type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string
  options: Array<{ label: string; value: string }>
}

type TextareaFieldProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string
}

export const labelClass = 'ui-label'
export const inputClass = 'ui-input px-3 py-2 text-sm outline-none'

export const InputField = ({ label, className = '', ...props }: InputFieldProps) => (
  <label className="grid gap-1.5">
    <span className={labelClass}>{label}</span>
    <input className={cn(inputClass, className)} {...props} />
  </label>
)

export const SelectField = ({ label, className = '', options, ...props }: SelectFieldProps) => (
  <label className="grid gap-1.5">
    <span className={labelClass}>{label}</span>
    <select className={cn(inputClass, 'appearance-none', className)} {...props}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </label>
)

export const TextareaField = ({ label, className = '', ...props }: TextareaFieldProps) => (
  <label className="grid gap-1.5">
    <span className={labelClass}>{label}</span>
    <textarea className={cn(inputClass, 'min-h-[110px] resize-y', className)} {...props} />
  </label>
)
