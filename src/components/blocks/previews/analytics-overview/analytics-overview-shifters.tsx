import { useState } from 'react'

const titleText = 'preview-title'

export const AnalyticsOverviewShifters = () => {
  const [period, setPeriod] = useState<'week' | 'month'>('week')
  const metrics = period === 'week' ? [36, 58, 41, 64] : [42, 66, 59, 82]

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Analytics Overview</h3>
      <div className="preview-segmented inline-flex p-1">
        {(['week', 'month'] as const).map((entry) => (
          <button
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wide ${
              period === entry
                ? 'preview-surface-active'
                : 'text-slate-500 dark:text-slate-400'
            }`}
            key={entry}
            onClick={() => setPeriod(entry)}
            type="button"
          >
            {entry}
          </button>
        ))}
      </div>
      <div className="grid min-h-28 grid-cols-4 items-end gap-2">
        {metrics.map((value, index) => (
          <div className="grid justify-items-center gap-1" key={`${period}-${index}`}>
            <div className="w-full rounded-md border border-[rgba(221,194,176,0.48)] bg-gradient-to-b from-[rgba(229,205,188,0.9)] to-[rgba(151,117,101,0.78)]" style={{ height: `${value}%` }} />
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">Q{index + 1}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
