import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { cn } from '../../../lib/cn'

type InputFieldShiftersProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  hint?: string
}

type SelectFieldShiftersProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string
  hint?: string
  options: Array<{ label: string; value: string }>
}

type TextareaFieldShiftersProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string
  hint?: string
}

export const labelClassShifters = 'shifters-field-label'
export const hintClassShifters = 'shifters-field-hint'
export const inputClassShifters = 'shifters-field-input px-3 py-2.5 text-sm outline-none'

export const InputFieldShifters = ({ label, hint, className = '', ...props }: InputFieldShiftersProps) => (
  <label className="grid gap-1.5">
    <span className={labelClassShifters}>{label}</span>
    <input className={cn(inputClassShifters, className)} {...props} />
    {hint && <span className={hintClassShifters}>{hint}</span>}
  </label>
)

export const SelectFieldShifters = ({ label, hint, className = '', options, ...props }: SelectFieldShiftersProps) => (
  <label className="grid gap-1.5">
    <span className={labelClassShifters}>{label}</span>
    <select className={cn(inputClassShifters, 'appearance-none', className)} {...props}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
    {hint && <span className={hintClassShifters}>{hint}</span>}
  </label>
)

export const TextareaFieldShifters = ({ label, hint, className = '', ...props }: TextareaFieldShiftersProps) => (
  <label className="grid gap-1.5">
    <span className={labelClassShifters}>{label}</span>
    <textarea className={cn(inputClassShifters, 'min-h-[110px] resize-y', className)} {...props} />
    {hint && <span className={hintClassShifters}>{hint}</span>}
  </label>
)
