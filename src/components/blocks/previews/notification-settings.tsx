import { useState } from 'react'
const glassPanel =
  'rounded-2xl border border-[rgba(238,223,211,0.45)] bg-[rgba(223,205,193,0.38)] p-3 shadow-[0_20px_36px_-30px_rgba(70,53,45,0.35)] backdrop-blur-[18px] dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(31,36,43,0.62)]'

const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

const initialNotifications = [
  { id: 'marketing', label: 'Marketing updates', enabled: true },
  { id: 'comments', label: 'Comment activity', enabled: true },
  { id: 'deployments', label: 'Deployment alerts', enabled: false },
]

export const NotificationSettingsPreview = () => {
  const [items, setItems] = useState(initialNotifications)

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Notification Settings</h3>
      <ul className="grid gap-2">
        {items.map((item) => (
          <li className={`${glassPanel} flex items-center justify-between`} key={item.id}>
            <span className="text-sm text-slate-700 dark:text-slate-200">{item.label}</span>
            <button
              className={`h-6 w-11 rounded-full border p-0.5 transition-all ${
                item.enabled
                  ? 'border-[rgba(233,214,202,0.5)] bg-[rgba(217,186,165,0.6)] dark:border-[rgba(182,193,207,0.3)] dark:bg-[rgba(88,102,119,0.62)]'
                  : 'border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)]'
              }`}
              onClick={() =>
                setItems((current) =>
                  current.map((entry) => (entry.id === item.id ? { ...entry, enabled: !entry.enabled } : entry)),
                )
              }
              type="button"
            >
              <span
                className={`block h-4 w-4 rounded-full bg-[rgba(255,247,242,0.92)] transition-transform dark:bg-[rgba(238,218,205,0.82)] ${
                  item.enabled ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
