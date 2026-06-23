import { useState } from 'react'
const glassPanel = 'preview-panel p-3'

export const CollapsibleShifters = () => {
  const [isExpanded, setIsExpanded] = useState(true)

  return (
    <div className={glassPanel}>
      <button className="flex w-full items-center justify-between text-left text-sm font-semibold text-slate-800 dark:text-slate-100" onClick={() => setIsExpanded((value) => !value)} type="button">
        <span>Deployment notes</span>
        <span>{isExpanded ? 'Hide' : 'Show'}</span>
      </button>
      {isExpanded && (
        <p className="mt-2 text-sm text-[rgba(96,75,68,0.78)] dark:text-[rgba(203,214,226,0.76)]">
          Latest deployment includes command palette improvements and table sorting updates.
        </p>
      )}
    </div>
  )
}
