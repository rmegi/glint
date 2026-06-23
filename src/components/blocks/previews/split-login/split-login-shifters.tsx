import { useState } from 'react'
import { ButtonShifters } from '../../../ui/ButtonShifters'

const titleText = 'preview-title'

const inputClass = 'preview-input rounded-xl px-3 py-2 text-sm outline-none transition-all duration-200'

export const SplitLoginShifters = () => {
  const [rememberMe, setRememberMe] = useState(true)

  return (
    <div className="grid preview-surface-inactive overflow-hidden rounded-2xl sm:grid-cols-2">
      <section className="grid content-center gap-2 border-b border-[rgba(233,214,202,0.28)] bg-[rgba(245,234,226,0.34)] p-4 dark:border-[rgba(168,179,193,0.2)] dark:bg-[rgba(34,39,47,0.58)] sm:border-b-0 sm:border-r">
        <p className="text-sm preview-muted-copy">Glint Cloud</p>
        <h3 className={titleText}>Welcome back</h3>
      </section>
      <form className="grid gap-3 p-4" onSubmit={(event) => event.preventDefault()}>
        <input className={inputClass} placeholder="name@studio.com" type="email" />
        <input className={inputClass} placeholder="••••••••" type="password" />
        <label className="inline-flex items-center gap-2 text-sm text-[rgba(96,75,68,0.78)] dark:text-[rgba(203,214,226,0.76)]">
          <input checked={rememberMe} onChange={() => setRememberMe((value) => !value)} type="checkbox" />
          <span>Remember this device</span>
        </label>
        <ButtonShifters variant="primary">Sign in</ButtonShifters>
      </form>
    </div>
  )
}
