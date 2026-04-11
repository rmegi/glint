import { useState } from 'react'
const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

export const QuickActionsPreview = () => {
  const [activeAction, setActiveAction] = useState('Sync')
  const actions = ['Sync', 'Share', 'Export', 'Archive']

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Quick Actions</h3>
      <div className="grid grid-cols-2 gap-2">
        {actions.map((action) => (
          <button
            className={`rounded-xl border px-3 py-2 text-sm font-semibold ${
              activeAction === action
                ? 'border-[rgba(233,214,202,0.6)] bg-[rgba(245,234,226,0.58)] text-[rgba(73,55,49,0.9)] dark:border-[rgba(186,197,211,0.34)] dark:bg-[rgba(48,55,65,0.72)] dark:text-[rgba(233,238,244,0.9)]'
                : 'border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] text-[rgba(96,75,68,0.76)] dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)] dark:text-[rgba(197,208,220,0.74)]'
            }`}
            key={action}
            onClick={() => setActiveAction(action)}
            type="button"
          >
            {action}
          </button>
        ))}
      </div>
      <p className="text-sm text-[rgba(115,84,73,0.86)] dark:text-[rgba(210,221,233,0.8)]">Last action: {activeAction}</p>
    </div>
  )
}
