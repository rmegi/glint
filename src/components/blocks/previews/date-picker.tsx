import { useState } from 'react'
const softText = 'text-sm text-[rgba(96,75,68,0.78)] dark:text-[rgba(203,214,226,0.76)]'

const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

export const DatePickerPreview = () => {
  const [selectedDay, setSelectedDay] = useState(14)

  return (
    <div className="grid max-w-xs gap-3">
      <h3 className={titleText}>Date Picker</h3>
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: 30 }, (_, index) => index + 1).map((day) => (
          <button
            className={`rounded-md border py-1 text-xs font-semibold ${
              selectedDay === day
                ? 'border-[rgba(233,214,202,0.6)] bg-[rgba(245,234,226,0.58)] text-[rgba(73,55,49,0.9)] dark:border-[rgba(186,197,211,0.34)] dark:bg-[rgba(48,55,65,0.72)] dark:text-[rgba(233,238,244,0.9)]'
                : 'border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] text-[rgba(96,75,68,0.76)] dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)] dark:text-[rgba(197,208,220,0.74)]'
            }`}
            key={day}
            onClick={() => setSelectedDay(day)}
            type="button"
          >
            {day}
          </button>
        ))}
      </div>
      <p className={softText}>Selected date: May {selectedDay}</p>
    </div>
  )
}
