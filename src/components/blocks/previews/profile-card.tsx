import { useState } from 'react'
const softText = 'text-sm text-[rgba(96,75,68,0.78)] dark:text-[rgba(203,214,226,0.76)]'

const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

const widgetCardClass =
  'relative overflow-hidden rounded-[1.75rem] border border-[rgba(238,223,211,0.45)] bg-[rgba(173,149,132,0.28)] p-4 shadow-[0_22px_38px_-30px_rgba(70,53,45,0.45)] backdrop-blur-[20px] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[rgba(245,232,222,0.58)] hover:shadow-[0_28px_42px_-28px_rgba(76,58,49,0.52)] active:translate-y-0 active:shadow-[inset_0_2px_8px_rgba(72,54,47,0.2)] dark:border-[rgba(180,192,206,0.3)] dark:bg-[rgba(31,36,43,0.62)]'

const glassToggleBase = 'rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all duration-200'

const glassToggleActive =
  'border-[rgba(233,214,202,0.6)] bg-[rgba(245,234,226,0.58)] text-[rgba(73,55,49,0.9)] dark:border-[rgba(186,197,211,0.34)] dark:bg-[rgba(48,55,65,0.72)] dark:text-[rgba(233,238,244,0.9)]'

const glassToggleInactive =
  'border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] text-[rgba(96,75,68,0.76)] dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)] dark:text-[rgba(197,208,220,0.74)]'

const profileStatuses = ['Available', 'Focus', 'Away'] as const

export const ProfileCardPreview = () => {
  const [status, setStatus] = useState<(typeof profileStatuses)[number]>('Available')
  const [lastAction, setLastAction] = useState('None')

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Profile Card</h3>
      <article className={widgetCardClass}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-2xl border border-[rgba(233,214,202,0.45)] bg-[rgba(247,238,232,0.44)] text-sm font-semibold text-[rgba(80,62,56,0.86)] dark:border-[rgba(176,187,201,0.26)] dark:bg-[rgba(37,43,51,0.64)] dark:text-[rgba(229,236,244,0.88)]">
              SS
            </span>
            <div>
              <p className="text-sm font-semibold text-[rgba(73,55,49,0.9)] dark:text-[rgba(233,238,244,0.9)]">Sansa Stark</p>
              <p className="text-xs text-[rgba(97,77,71,0.75)] dark:text-[rgba(194,206,218,0.72)]">Head of Product</p>
            </div>
          </div>
          <span className="rounded-full border border-[rgba(233,214,202,0.4)] bg-[rgba(245,234,226,0.38)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[rgba(99,76,70,0.72)] dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)] dark:text-[rgba(186,199,212,0.68)]">
            {status}
          </span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {profileStatuses.map((entry) => (
            <button
              className={`${glassToggleBase} ${status === entry ? glassToggleActive : glassToggleInactive}`}
              key={entry}
              onClick={() => setStatus(entry)}
              type="button"
            >
              {entry}
            </button>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            className="rounded-xl border border-[rgba(233,214,202,0.42)] bg-[rgba(248,239,233,0.44)] px-3 py-2 text-sm font-medium text-[rgba(83,63,57,0.86)] transition-all duration-200 hover:bg-[rgba(248,239,233,0.6)] dark:border-[rgba(179,190,204,0.28)] dark:bg-[rgba(52,60,71,0.72)] dark:text-[rgba(222,231,241,0.86)]"
            onClick={() => setLastAction('Message')}
            type="button"
          >
            Message
          </button>
          <button
            className="rounded-xl border border-[rgba(233,214,202,0.38)] bg-[rgba(248,239,233,0.34)] px-3 py-2 text-sm text-[rgba(85,66,60,0.78)] transition-all duration-200 hover:bg-[rgba(248,239,233,0.5)] dark:border-[rgba(176,187,201,0.26)] dark:bg-[rgba(34,40,48,0.64)] dark:text-[rgba(197,208,220,0.74)]"
            onClick={() => setLastAction('Follow')}
            type="button"
          >
            Follow
          </button>
        </div>
      </article>
      <p className={softText}>Last action: {lastAction}</p>
    </div>
  )
}
