import { useState } from 'react'
import { ButtonShifters } from '../../../ui/ButtonShifters'

const titleText = 'preview-title'

const inputClass = 'preview-input rounded-xl px-3 py-2 text-sm outline-none transition-all duration-200'

export const SignInCardShifters = () => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)

  return (
    <form className="grid max-w-md gap-3" onSubmit={(event) => event.preventDefault()}>
      <h3 className={titleText}>Sign In</h3>
      <input className={inputClass} placeholder="name@company.com" type="email" />
      <div className="grid gap-2">
        <input className={inputClass} placeholder="••••••••" type={isPasswordVisible ? 'text' : 'password'} />
        <button
          className="preview-button-lite w-fit rounded-lg px-2.5 py-1 text-xs font-semibold"
          onClick={() => setIsPasswordVisible((value) => !value)}
          type="button"
        >
          {isPasswordVisible ? 'Hide' : 'Show'}
        </button>
      </div>
      <ButtonShifters variant="primary">Continue</ButtonShifters>
    </form>
  )
}
