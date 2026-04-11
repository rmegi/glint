import { useState } from 'react'
const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

const inputClass =
  'w-full rounded-xl border border-[rgba(233,214,202,0.45)] bg-[rgba(247,238,232,0.46)] px-3 py-2 text-sm text-[rgba(71,54,48,0.88)] outline-none transition-all duration-200 placeholder:text-[rgba(109,88,80,0.65)] focus:border-[rgba(218,183,164,0.72)] focus:ring-2 focus:ring-[rgba(218,183,164,0.28)] dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(36,42,50,0.62)] dark:text-[rgba(233,239,246,0.9)] dark:placeholder:text-[rgba(173,185,199,0.62)] dark:focus:ring-[rgba(124,152,181,0.32)]'

const glassToggleActive =
  'border-[rgba(233,214,202,0.6)] bg-[rgba(245,234,226,0.58)] text-[rgba(73,55,49,0.9)] dark:border-[rgba(186,197,211,0.34)] dark:bg-[rgba(48,55,65,0.72)] dark:text-[rgba(233,238,244,0.9)]'

const glassToggleInactive =
  'border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] text-[rgba(96,75,68,0.76)] dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)] dark:text-[rgba(197,208,220,0.74)]'

const actionSheetCommands = [
  { id: 'john-snow-deploy', group: 'Actions', label: 'Deploy latest branch', hint: '⌘D' },
  { id: 'john-snow-audit', group: 'Actions', label: 'Run UI audit', hint: '⌘U' },
  { id: 'john-snow-theme', group: 'Preferences', label: 'Switch warm glass theme', hint: '⌘T' },
  { id: 'john-snow-team', group: 'Navigation', label: 'Open team board', hint: '⌘K' },
]

export const CommandActionSheetPreview = () => {
  const [query, setQuery] = useState('')
  const [activeCommand, setActiveCommand] = useState(actionSheetCommands[0].id)

  const filtered = actionSheetCommands.filter((command) =>
    `${command.label} ${command.group}`.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Command Action Sheet</h3>
      <input className={inputClass} onChange={(event) => setQuery(event.target.value)} placeholder="Search command..." value={query} />
      <div className="grid gap-2">
        {filtered.map((command) => (
          <button
            className={`grid grid-cols-[auto_1fr_auto] items-center gap-2 rounded-2xl border px-3 py-2 text-left transition-all duration-200 ${
              activeCommand === command.id ? glassToggleActive : glassToggleInactive
            }`}
            key={command.id}
            onClick={() => setActiveCommand(command.id)}
            type="button"
          >
            <span className="rounded-lg border border-[rgba(233,214,202,0.45)] bg-[rgba(247,238,232,0.44)] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] dark:border-[rgba(176,187,201,0.26)] dark:bg-[rgba(37,43,51,0.64)]">
              {command.group}
            </span>
            <span className="text-sm font-medium">{command.label}</span>
            <span className="text-[11px] opacity-80">{command.hint}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
