import { useState } from 'react'
const titleText = 'preview-title'

export const QuickActionsShifters = () => {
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
                ? 'preview-surface-active'
                : 'preview-surface-inactive'
            }`}
            key={action}
            onClick={() => setActiveAction(action)}
            type="button"
          >
            {action}
          </button>
        ))}
      </div>
      <p className="text-sm preview-copy">Last action: {activeAction}</p>
    </div>
  )
}
