import { useState } from 'react'

const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

export const AnalyticsOverviewPreview = () => {
  const [period, setPeriod] = useState<'week' | 'month'>('week')
  const metrics = period === 'week' ? [36, 58, 41, 64] : [42, 66, 59, 82]

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Analytics Overview</h3>
      <div className="inline-flex rounded-xl border border-[rgba(228,210,198,0.45)] bg-[rgba(225,206,193,0.35)] p-1 backdrop-blur-[18px] dark:border-[rgba(174,186,200,0.26)] dark:bg-[rgba(39,45,53,0.56)]">
        {(['week', 'month'] as const).map((entry) => (
          <button
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wide ${
              period === entry
                ? 'bg-[rgba(247,239,233,0.68)] text-[rgba(77,58,52,0.9)] dark:bg-[rgba(58,66,77,0.7)] dark:text-[rgba(236,241,247,0.92)]'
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
