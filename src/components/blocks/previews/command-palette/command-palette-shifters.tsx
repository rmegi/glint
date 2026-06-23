import { useState } from 'react'
const glassPanel = 'preview-panel p-3'

const titleText = 'preview-title'

const inputClass =
  'preview-input rounded-xl px-3 py-2 text-sm outline-none transition-all duration-200'

const commandItems = ['Dashboard', 'Billing', 'Team Settings', 'Create Component', 'Invite Member']

export const CommandPaletteShifters = () => {
  const [query, setQuery] = useState('')
  const filteredItems = commandItems.filter((item) => item.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Command Palette</h3>
      <input className={inputClass} onChange={(event) => setQuery(event.target.value)} placeholder="Type a command..." value={query} />
      <div className="grid gap-2">
        {filteredItems.map((item) => (
          <button className={`${glassPanel} text-left text-sm preview-strong`} key={item} type="button">
            {item}
          </button>
        ))}
      </div>
    </div>
  )
}
