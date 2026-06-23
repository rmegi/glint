import { useState } from 'react'
const titleText = 'preview-title'

const glassToggleActive = 'preview-surface-active'

const glassToggleInactive = 'preview-surface-inactive'

const timelineEvents = [
  { id: 'john-snow-kickoff', title: 'Kickoff review', time: '08:00' },
  { id: 'john-snow-sync', title: 'Design sync', time: '10:30' },
  { id: 'john-snow-build', title: 'Build check', time: '13:00' },
  { id: 'john-snow-release', title: 'Release gate', time: '16:20' },
]

export const TimelineShifters = () => {
  const [activeEventId, setActiveEventId] = useState(timelineEvents[1].id)

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Timeline</h3>
      <div className="relative grid gap-2 pl-4">
        <span className="pointer-events-none absolute bottom-3 left-[0.42rem] top-3 w-px bg-[rgba(160,128,112,0.32)] dark:bg-[rgba(136,151,168,0.34)]" />
        {timelineEvents.map((event) => (
          <button
            className={`relative grid gap-0.5 rounded-2xl border px-3 py-2 text-left transition-all duration-200 ${
              activeEventId === event.id ? glassToggleActive : glassToggleInactive
            }`}
            key={event.id}
            onClick={() => setActiveEventId(event.id)}
            type="button"
          >
            <span
              className={`absolute -left-[1.08rem] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border ${
                activeEventId === event.id
                  ? 'border-[rgba(205,171,151,0.72)] bg-[rgba(216,183,164,0.86)]'
                  : 'border-[rgba(181,153,138,0.56)] bg-[rgba(237,224,215,0.82)] dark:border-[rgba(162,176,192,0.56)] dark:bg-[rgba(74,84,98,0.82)]'
              }`}
            />
            <p className="text-sm font-semibold">{event.title}</p>
            <p className="text-xs opacity-80">{event.time}</p>
          </button>
        ))}
      </div>
    </div>
  )
}
