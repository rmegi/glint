import { useState } from 'react'
import { Button } from '../../ui/Button'

const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

const inputClass =
  'w-full rounded-xl border border-[rgba(233,214,202,0.45)] bg-[rgba(247,238,232,0.46)] px-3 py-2 text-sm text-[rgba(71,54,48,0.88)] outline-none transition-all duration-200 placeholder:text-[rgba(109,88,80,0.65)] focus:border-[rgba(218,183,164,0.72)] focus:ring-2 focus:ring-[rgba(218,183,164,0.28)] dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(36,42,50,0.62)] dark:text-[rgba(233,239,246,0.9)] dark:placeholder:text-[rgba(173,185,199,0.62)] dark:focus:ring-[rgba(124,152,181,0.32)]'

export const SplitLoginPreview = () => {
  const [rememberMe, setRememberMe] = useState(true)

  return (
    <div className="grid overflow-hidden rounded-2xl border border-[rgba(233,214,202,0.38)] dark:border-[rgba(173,184,197,0.24)] sm:grid-cols-2">
      <section className="grid content-center gap-2 border-b border-[rgba(233,214,202,0.28)] bg-[rgba(245,234,226,0.34)] p-4 dark:border-[rgba(168,179,193,0.2)] dark:bg-[rgba(34,39,47,0.58)] sm:border-b-0 sm:border-r">
        <p className="text-sm text-slate-500 dark:text-slate-400">Glint Cloud</p>
        <h3 className={titleText}>Welcome back</h3>
      </section>
      <form className="grid gap-3 p-4" onSubmit={(event) => event.preventDefault()}>
        <input className={inputClass} placeholder="name@studio.com" type="email" />
        <input className={inputClass} placeholder="••••••••" type="password" />
        <label className="inline-flex items-center gap-2 text-sm text-[rgba(96,75,68,0.78)] dark:text-[rgba(203,214,226,0.76)]">
          <input checked={rememberMe} onChange={() => setRememberMe((value) => !value)} type="checkbox" />
          <span>Remember this device</span>
        </label>
        <Button variant="primary">Sign in</Button>
      </form>
    </div>
  )
}
