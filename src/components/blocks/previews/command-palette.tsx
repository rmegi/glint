import { useState } from 'react'
const glassPanel =
  'rounded-2xl border border-[rgba(238,223,211,0.45)] bg-[rgba(223,205,193,0.38)] p-3 shadow-[0_20px_36px_-30px_rgba(70,53,45,0.35)] backdrop-blur-[18px] dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(31,36,43,0.62)]'

const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

const inputClass =
  'w-full rounded-xl border border-[rgba(233,214,202,0.45)] bg-[rgba(247,238,232,0.46)] px-3 py-2 text-sm text-[rgba(71,54,48,0.88)] outline-none transition-all duration-200 placeholder:text-[rgba(109,88,80,0.65)] focus:border-[rgba(218,183,164,0.72)] focus:ring-2 focus:ring-[rgba(218,183,164,0.28)] dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(36,42,50,0.62)] dark:text-[rgba(233,239,246,0.9)] dark:placeholder:text-[rgba(173,185,199,0.62)] dark:focus:ring-[rgba(124,152,181,0.32)]'

const commandItems = ['Dashboard', 'Billing', 'Team Settings', 'Create Component', 'Invite Member']

export const CommandPalettePreview = () => {
  const [query, setQuery] = useState('')
  const filteredItems = commandItems.filter((item) => item.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Command Palette</h3>
      <input className={inputClass} onChange={(event) => setQuery(event.target.value)} placeholder="Type a command..." value={query} />
      <div className="grid gap-2">
        {filteredItems.map((item) => (
          <button className={`${glassPanel} text-left text-sm text-slate-700 dark:text-slate-200`} key={item} type="button">
            {item}
          </button>
        ))}
      </div>
    </div>
  )
}
