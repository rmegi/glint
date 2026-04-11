import { useState } from 'react'
const glassPanel =
  'rounded-2xl border border-[rgba(238,223,211,0.45)] bg-[rgba(223,205,193,0.38)] p-3 shadow-[0_20px_36px_-30px_rgba(70,53,45,0.35)] backdrop-blur-[18px] dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(31,36,43,0.62)]'

export const CollapsiblePreview = () => {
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
