import { useState } from 'react'
const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

const widgetCardClass =
  'relative overflow-hidden rounded-[1.75rem] border border-[rgba(238,223,211,0.45)] bg-[rgba(173,149,132,0.28)] p-4 shadow-[0_22px_38px_-30px_rgba(70,53,45,0.45)] backdrop-blur-[20px] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[rgba(245,232,222,0.58)] hover:shadow-[0_28px_42px_-28px_rgba(76,58,49,0.52)] active:translate-y-0 active:shadow-[inset_0_2px_8px_rgba(72,54,47,0.2)] dark:border-[rgba(180,192,206,0.3)] dark:bg-[rgba(31,36,43,0.62)]'

const glassToggleActive =
  'border-[rgba(233,214,202,0.6)] bg-[rgba(245,234,226,0.58)] text-[rgba(73,55,49,0.9)] dark:border-[rgba(186,197,211,0.34)] dark:bg-[rgba(48,55,65,0.72)] dark:text-[rgba(233,238,244,0.9)]'

export const MetricRingPreview = () => {
  const [progressValue, setProgressValue] = useState(72)
  const [goal, setGoal] = useState<'focus' | 'balance'>('focus')

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Metric Ring</h3>
      <article className={`${widgetCardClass} grid place-items-center gap-4`}>
        <div
          className="grid h-36 w-36 place-items-center rounded-full border border-[rgba(233,214,202,0.42)] bg-[conic-gradient(rgba(171,130,113,0.72)_0deg,rgba(171,130,113,0.72)_calc(var(--metric)*1deg),rgba(247,238,232,0.35)_calc(var(--metric)*1deg),rgba(247,238,232,0.35)_360deg)] p-3 dark:border-[rgba(176,187,201,0.28)] dark:bg-[conic-gradient(rgba(110,130,152,0.72)_0deg,rgba(110,130,152,0.72)_calc(var(--metric)*1deg),rgba(52,60,71,0.7)_calc(var(--metric)*1deg),rgba(52,60,71,0.7)_360deg)]"
          style={{ ['--metric' as string]: (progressValue / 100) * 360 }}
        >
          <div className="grid h-full w-full place-items-center rounded-full bg-[rgba(247,238,232,0.58)] text-center dark:bg-[rgba(37,43,51,0.72)]">
            <p className="text-2xl font-semibold text-[rgba(76,58,52,0.9)] dark:text-[rgba(232,238,245,0.9)]">{progressValue}%</p>
            <p className="text-[10px] uppercase tracking-[0.08em] text-[rgba(99,76,70,0.72)] dark:text-[rgba(186,199,212,0.68)]">
              {goal}
            </p>
          </div>
        </div>
        <input
          className="w-full accent-[rgba(165,126,110,0.8)]"
          max={100}
          min={0}
          onChange={(event) => setProgressValue(Number(event.target.value))}
          type="range"
          value={progressValue}
        />
      </article>
      <div className="inline-flex rounded-xl border border-[rgba(228,210,198,0.45)] bg-[rgba(225,206,193,0.35)] p-1 backdrop-blur-[18px] dark:border-[rgba(174,186,200,0.26)] dark:bg-[rgba(39,45,53,0.56)]">
        {(['focus', 'balance'] as const).map((entry) => (
          <button
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wide ${
              goal === entry ? glassToggleActive : 'text-slate-500 dark:text-slate-400'
            }`}
            key={entry}
            onClick={() => setGoal(entry)}
            type="button"
          >
            {entry}
          </button>
        ))}
      </div>
    </div>
  )
}
