import { useState } from 'react'
const titleText = 'preview-title'

const weekdays = [
  { day: 'Mon', date: '14' },
  { day: 'Tue', date: '15' },
  { day: 'Wed', date: '16' },
  { day: 'Thu', date: '17' },
  { day: 'Fri', date: '18' },
]

export const CalendarStripShifters = () => {
  const [selectedDate, setSelectedDate] = useState('16')

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Weekly Schedule</h3>
      <div className="grid grid-cols-5 gap-2">
        {weekdays.map((item) => (
          <button
            className={`rounded-xl border px-1 py-2 ${
              selectedDate === item.date
                ? 'preview-surface-active'
                : 'preview-surface-inactive'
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
