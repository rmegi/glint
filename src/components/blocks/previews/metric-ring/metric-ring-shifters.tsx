import { useState } from 'react'
const titleText = 'preview-title'

const widgetCardClass = 'preview-widget relative overflow-hidden rounded-[1.75rem] p-4 transition-all duration-200 ease-out'

const glassToggleActive =
  'preview-surface-active'

export const MetricRingShifters = () => {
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
      <div className="preview-segmented inline-flex p-1">
        {(['focus', 'balance'] as const).map((entry) => (
          <button
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wide ${
              goal === entry ? glassToggleActive : 'preview-muted-copy'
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
