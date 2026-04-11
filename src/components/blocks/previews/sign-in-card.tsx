import { useState } from 'react'
import { Button } from '../../ui/Button'

const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

const inputClass =
  'w-full rounded-xl border border-[rgba(233,214,202,0.45)] bg-[rgba(247,238,232,0.46)] px-3 py-2 text-sm text-[rgba(71,54,48,0.88)] outline-none transition-all duration-200 placeholder:text-[rgba(109,88,80,0.65)] focus:border-[rgba(218,183,164,0.72)] focus:ring-2 focus:ring-[rgba(218,183,164,0.28)] dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(36,42,50,0.62)] dark:text-[rgba(233,239,246,0.9)] dark:placeholder:text-[rgba(173,185,199,0.62)] dark:focus:ring-[rgba(124,152,181,0.32)]'

export const SignInCardPreview = () => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)

  return (
    <form className="grid max-w-md gap-3" onSubmit={(event) => event.preventDefault()}>
      <h3 className={titleText}>Sign In</h3>
      <input className={inputClass} placeholder="name@company.com" type="email" />
      <div className="grid gap-2">
        <input className={inputClass} placeholder="••••••••" type={isPasswordVisible ? 'text' : 'password'} />
        <button
          className="w-fit rounded-lg border border-[rgba(233,214,202,0.45)] bg-[rgba(247,238,232,0.46)] px-2.5 py-1 text-xs font-semibold text-[rgba(97,76,69,0.8)] dark:border-[rgba(176,187,201,0.26)] dark:bg-[rgba(37,43,51,0.64)] dark:text-[rgba(202,214,226,0.78)]"
          onClick={() => setIsPasswordVisible((value) => !value)}
          type="button"
        >
          {isPasswordVisible ? 'Hide' : 'Show'}
        </button>
      </div>
      <Button variant="primary">Continue</Button>
    </form>
  )
}
