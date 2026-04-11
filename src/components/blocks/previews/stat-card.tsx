import { useState } from 'react'

const glassPanel =
  'rounded-2xl border border-[rgba(238,223,211,0.45)] bg-[rgba(223,205,193,0.38)] p-3 shadow-[0_20px_36px_-30px_rgba(70,53,45,0.35)] backdrop-blur-[18px] dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(31,36,43,0.62)]'

const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

const glassToggleActive =
  'border-[rgba(233,214,202,0.6)] bg-[rgba(245,234,226,0.58)] text-[rgba(73,55,49,0.9)] dark:border-[rgba(186,197,211,0.34)] dark:bg-[rgba(48,55,65,0.72)] dark:text-[rgba(233,238,244,0.9)]'

const statMetricData = {
  week: [34, 52, 44, 60, 56],
  month: [42, 58, 62, 55, 68],
} as const

export const StatCardPreview = () => {
  const [period, setPeriod] = useState<'week' | 'month'>('week')
  const values = statMetricData[period]
  const total = values.reduce((sum, value) => sum + value, 0)

  return (
    <div className="grid gap-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className={titleText}>Stat Card</h3>
        <div className="inline-flex rounded-xl border border-[rgba(228,210,198,0.45)] bg-[rgba(225,206,193,0.35)] p-1 backdrop-blur-[18px] dark:border-[rgba(174,186,200,0.26)] dark:bg-[rgba(39,45,53,0.56)]">
          {(['week', 'month'] as const).map((entry) => (
            <button
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ${
                period === entry ? glassToggleActive : 'text-slate-500 dark:text-slate-400'
              }`}
              key={entry}
              onClick={() => setPeriod(entry)}
              type="button"
            >
              {entry}
            </button>
          ))}
        </div>
      </div>
      <article className={glassPanel}>
        <p className="text-xs text-slate-500 dark:text-slate-400">Revenue total</p>
        <p className="mt-1 text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">${total}K</p>
        <div className="mt-3 grid grid-cols-5 items-end gap-1.5">
          {values.map((value, index) => (
            <div className="grid justify-items-center gap-1" key={`${period}-${index}`}>
              <div
                className="w-full rounded-md border border-[rgba(221,194,176,0.48)] bg-gradient-to-b from-[rgba(229,205,188,0.9)] to-[rgba(151,117,101,0.78)]"
                style={{ height: `${value}%` }}
              />
              <span className="text-[10px] text-[rgba(103,79,71,0.7)] dark:text-[rgba(179,194,209,0.66)]">
                {index + 1}
              </span>
            </div>
          ))}
        </div>
      </article>
    </div>
  )
}
