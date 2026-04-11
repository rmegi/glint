import { useState } from 'react'
const glassPanel =
  'rounded-2xl border border-[rgba(238,223,211,0.45)] bg-[rgba(223,205,193,0.38)] p-3 shadow-[0_20px_36px_-30px_rgba(70,53,45,0.35)] backdrop-blur-[18px] dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(31,36,43,0.62)]'

const arWeekdayOptions = [
  { day: '11', label: 'M' },
  { day: '12', label: 'T' },
  { day: '13', label: 'W' },
  { day: '14', label: 'T' },
  { day: '15', label: 'F' },
]

const arAgendaRows = [
  { hour: '6 AM', title: 'Sleep', time: '12:00 - 7:00 AM' },
  { hour: '7 AM', title: 'Gym', time: '7:00 - 8:00 AM' },
  { hour: '9 AM', title: 'Stand up', time: '9:00 - 9:30 AM' },
  { hour: '10 AM', title: 'Product demo', time: '10:00 - 10:30 AM' },
  { hour: '11 AM', title: 'Eng review', time: '11:00 - 11:45 AM' },
]

const arMessageRows = [
  'Alex Kain updated invitation for engineering review.',
  'Cory +3 finalized venue details for mom’s birthday.',
  'Mixpanel report is ready for monthly growth review.',
  'Figma added 4 comments in the Alpha-1 board.',
  'Michelle shared account URL updates for onboarding.',
]

export const ArAssistantDashboardPreview = () => {
  const [selectedDay, setSelectedDay] = useState('13')

  return (
    <div className="grid max-w-3xl gap-3">
      <div className="flex items-center gap-3 rounded-2xl border border-[rgba(238,223,211,0.45)] bg-[rgba(223,205,193,0.38)] p-3 shadow-[0_20px_36px_-30px_rgba(70,53,45,0.35)] backdrop-blur-[18px] dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(31,36,43,0.62)]">
        <span className="h-8 w-8 rounded-full bg-[radial-gradient(circle_at_40%_35%,rgba(255,240,226,0.96)_0%,rgba(226,186,158,0.82)_32%,rgba(171,128,107,0.68)_66%,rgba(171,128,107,0.18)_100%)] shadow-[0_0_0_6px_rgba(198,160,137,0.2)]" />
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">Senti</p>
          <p className="text-sm text-slate-800 dark:text-slate-100">Good morning Dana, you have 5 meetings & 2 events.</p>
        </div>
      </div>

      <section className="grid gap-3 rounded-3xl border border-[rgba(238,223,211,0.45)] bg-[rgba(219,198,184,0.3)] p-3 backdrop-blur-[20px] dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(31,36,43,0.62)] lg:grid-cols-[1.05fr_0.95fr]">
        <div className="grid gap-3">
          <div className="grid grid-cols-5 gap-2">
            {arWeekdayOptions.map((item) => (
              <button
                className={`rounded-xl border px-2 py-2 text-center ${
                  selectedDay === item.day
                    ? 'border-[rgba(233,214,202,0.6)] bg-[rgba(245,234,226,0.58)] text-[rgba(73,55,49,0.9)] dark:border-[rgba(186,197,211,0.34)] dark:bg-[rgba(48,55,65,0.72)] dark:text-[rgba(233,238,244,0.9)]'
                    : 'border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] text-[rgba(96,75,68,0.76)] dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)] dark:text-[rgba(197,208,220,0.74)]'
                }`}
                key={item.day}
                onClick={() => setSelectedDay(item.day)}
                type="button"
              >
                <span className="block text-[10px] font-semibold">{item.day}</span>
                <strong className="text-lg leading-none">{item.label}</strong>
              </button>
            ))}
          </div>
          <div className="grid gap-2">
            {arAgendaRows.map((row) => (
              <div className="grid grid-cols-[44px_1fr] items-center gap-2" key={`${row.hour}-${row.title}`}>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{row.hour}</span>
                <div className="rounded-xl border border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] px-3 py-2 dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)]">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{row.title}</p>
                  <small className="text-xs text-slate-500 dark:text-slate-400">{row.time}</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-3">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <article className={glassPanel}>
              <p className="text-xs text-slate-500 dark:text-slate-400">About 2 hours until your first meeting</p>
              <h4 className="mt-1 text-4xl font-medium tracking-tight text-slate-900 dark:text-slate-100">6:49 am</h4>
            </article>
            <article className={glassPanel}>
              <p className="text-xs text-slate-500 dark:text-slate-400">San Francisco</p>
              <h4 className="mt-1 text-4xl font-medium tracking-tight text-slate-900 dark:text-slate-100">72° ☀</h4>
            </article>
          </div>
          <article className={glassPanel}>
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">22 new messages about Product Launch and Mom’s Birthday Party</p>
            <ul className="mt-2 grid max-h-44 gap-1 overflow-auto">
              {arMessageRows.map((row) => (
                <li className="rounded-lg border border-[rgba(233,214,202,0.34)] bg-[rgba(245,234,226,0.34)] px-2.5 py-1.5 text-[11px] text-[rgba(99,76,70,0.74)] dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.62)] dark:text-[rgba(197,208,220,0.74)]" key={row}>
                  {row}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </div>
  )
}
