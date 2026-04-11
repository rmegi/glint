import { useState } from 'react'
const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

const weekdays = [
  { day: 'Mon', date: '14' },
  { day: 'Tue', date: '15' },
  { day: 'Wed', date: '16' },
  { day: 'Thu', date: '17' },
  { day: 'Fri', date: '18' },
]

export const CalendarStripPreview = () => {
  const [selectedDate, setSelectedDate] = useState('16')

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Weekly Schedule</h3>
      <div className="grid grid-cols-5 gap-2">
        {weekdays.map((item) => (
          <button
            className={`rounded-xl border px-1 py-2 ${
              selectedDate === item.date
                ? 'border-[rgba(233,214,202,0.6)] bg-[rgba(245,234,226,0.58)] text-[rgba(73,55,49,0.9)] dark:border-[rgba(186,197,211,0.34)] dark:bg-[rgba(48,55,65,0.72)] dark:text-[rgba(233,238,244,0.9)]'
                : 'border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] text-[rgba(96,75,68,0.76)] dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)] dark:text-[rgba(197,208,220,0.74)]'
            }`}
            key={item.date}
            onClick={() => setSelectedDate(item.date)}
            type="button"
          >
            <span className="block text-[10px] uppercase tracking-wide">{item.day}</span>
            <strong className="text-sm">{item.date}</strong>
          </button>
        ))}
      </div>
    </div>
  )
}
