import { useEffect, useState } from 'react'
const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

const clockCities = [
  { id: 'sf', label: 'San Francisco', timezone: 'America/Los_Angeles' },
  { id: 'tlv', label: 'Tel Aviv', timezone: 'Asia/Jerusalem' },
  { id: 'tokyo', label: 'Tokyo', timezone: 'Asia/Tokyo' },
] as const

const widgetCardClass =
  'relative overflow-hidden rounded-[1.75rem] border border-[rgba(238,223,211,0.45)] bg-[rgba(173,149,132,0.28)] p-4 shadow-[0_22px_38px_-30px_rgba(70,53,45,0.45)] backdrop-blur-[20px] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[rgba(245,232,222,0.58)] hover:shadow-[0_28px_42px_-28px_rgba(76,58,49,0.52)] active:translate-y-0 active:shadow-[inset_0_2px_8px_rgba(72,54,47,0.2)] dark:border-[rgba(180,192,206,0.3)] dark:bg-[rgba(31,36,43,0.62)]'

export const GlassClockPreview = () => {
  const [now, setNow] = useState(() => new Date())
  const [cityId, setCityId] = useState<(typeof clockCities)[number]['id']>('sf')

  useEffect(() => {
    const timerId = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timerId)
  }, [])

  const city = clockCities.find((entry) => entry.id === cityId) ?? clockCities[0]
  const seconds = now.getSeconds()
  const minutes = now.getMinutes()
  const hours = now.getHours() % 12
  const secondAngle = seconds * 6
  const minuteAngle = minutes * 6 + seconds * 0.1
  const hourAngle = hours * 30 + minutes * 0.5
  const timeString = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
    timeZone: city.timezone,
  }).format(now)
  const dateString = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    timeZone: city.timezone,
  }).format(now)

  return (
    <div className="grid max-w-md gap-3">
      <div className="flex items-center justify-between">
        <h3 className={titleText}>Glass Clock</h3>
        <span className="rounded-full border border-[rgba(233,214,202,0.45)] bg-[rgba(245,234,226,0.42)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[rgba(99,76,70,0.74)] dark:border-[rgba(179,190,204,0.28)] dark:bg-[rgba(34,39,47,0.58)] dark:text-[rgba(192,205,217,0.72)]">
          Live
        </span>
      </div>

      <article className={widgetCardClass}>
        <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-white/35 dark:bg-white/15" />
        <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[rgba(105,82,73,0.78)] dark:text-[rgba(188,201,214,0.68)]">
          {city.label}
        </p>
        <p className="mt-1 text-sm text-[rgba(97,77,70,0.78)] dark:text-[rgba(194,206,218,0.72)]">{dateString}</p>

        <div className="mt-4 grid place-items-center">
          <div className="grid h-52 w-52 place-items-center rounded-[1.6rem] bg-[rgba(236,223,212,0.28)] backdrop-blur-[16px] dark:bg-[rgba(68,76,88,0.3)]">
            <div className="relative h-40 w-40 rounded-full bg-[rgba(248,239,231,0.36)] dark:bg-[rgba(84,93,107,0.26)]">
              {Array.from({ length: 12 }, (_, index) => (
                <span
                  className="absolute left-1/2 top-1/2 h-1.5 w-px origin-bottom bg-[rgba(103,79,71,0.34)] dark:bg-[rgba(238,218,205,0.28)]"
                  key={`marker-${index}`}
                  style={{
                    transform: `translate(-50%, -100%) rotate(${index * 30}deg) translateY(-73px)`,
                  }}
                />
              ))}

              {[
                { label: '12', x: '50%', y: '10%' },
                { label: '3', x: '90%', y: '50%' },
                { label: '6', x: '50%', y: '90%' },
                { label: '9', x: '10%', y: '50%' },
              ].map((numeral) => (
                <span
                  className="absolute -translate-x-1/2 -translate-y-1/2 text-[10px] font-medium text-[rgba(99,75,68,0.42)] dark:text-[rgba(149,165,181,0.46)]"
                  key={numeral.label}
                  style={{ left: numeral.x, top: numeral.y }}
                >
                  {numeral.label}
                </span>
              ))}

              <span
                className="absolute left-1/2 top-1/2 h-11 w-px origin-bottom rounded-full bg-[rgba(76,58,52,0.8)] dark:bg-[rgba(242,225,213,0.7)]"
                style={{ transform: `translate(-50%, -100%) rotate(${hourAngle}deg)` }}
              />
              <span
                className="absolute left-1/2 top-1/2 h-[3.8rem] w-px origin-bottom rounded-full bg-[rgba(89,68,61,0.7)] dark:bg-[rgba(239,220,208,0.6)]"
                style={{ transform: `translate(-50%, -100%) rotate(${minuteAngle}deg)` }}
              />
              <span
                className="absolute left-1/2 top-1/2 h-[4.4rem] w-px origin-bottom rounded-full bg-[rgba(120,86,79,0.54)] dark:bg-[rgba(249,228,214,0.44)]"
                style={{ transform: `translate(-50%, -100%) rotate(${secondAngle}deg)` }}
              />
              <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[rgba(104,75,68,0.72)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.24)] dark:bg-[rgba(247,227,214,0.44)]" />
            </div>
          </div>
        </div>

        <p className="mt-3 text-center text-[11px] font-medium tracking-[0.08em] text-[rgba(103,79,71,0.7)] dark:text-[rgba(179,194,209,0.66)]">
          {timeString}
        </p>
      </article>

      <div className="inline-flex rounded-xl border border-[rgba(228,210,198,0.45)] bg-[rgba(225,206,193,0.35)] p-1 backdrop-blur-[18px] dark:border-[rgba(174,186,200,0.26)] dark:bg-[rgba(39,45,53,0.56)]">
        {clockCities.map((entry) => (
          <button
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-200 ${
              cityId === entry.id
                ? 'bg-[rgba(247,239,233,0.68)] text-[rgba(77,58,52,0.9)] dark:bg-[rgba(58,66,77,0.7)] dark:text-[rgba(236,241,247,0.92)]'
                : 'text-[rgba(105,82,73,0.72)] dark:text-[rgba(185,198,211,0.68)]'
            }`}
            key={entry.id}
            onClick={() => setCityId(entry.id)}
            type="button"
          >
            {entry.label}
          </button>
        ))}
      </div>
    </div>
  )
}
