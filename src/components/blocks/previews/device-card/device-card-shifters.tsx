import { useState } from 'react'
const glassPanel = 'preview-panel p-3'

const titleText = 'preview-title'

const deviceRowsInitial = [
  { id: 'john-snow-phone', name: 'John Snow iPhone', battery: 82, on: true },
  { id: 'john-snow-watch', name: 'John Snow Watch', battery: 64, on: true },
  { id: 'john-snow-airpods', name: 'John Snow AirPods', battery: 34, on: false },
]

export const DeviceCardShifters = () => {
  const [devices, setDevices] = useState(deviceRowsInitial)

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Device Card</h3>
      <div className="grid gap-2">
        {devices.map((device) => (
          <article className={`${glassPanel} grid grid-cols-[1fr_auto] items-center gap-2`} key={device.id}>
            <div>
              <p className="text-sm font-semibold preview-strong">{device.name}</p>
              <p className="text-xs preview-muted-copy">Battery {device.battery}%</p>
            </div>
            <button
              className={`h-6 w-11 rounded-full border p-0.5 transition-all ${
                device.on
                  ? 'border-[rgba(233,214,202,0.5)] bg-[rgba(217,186,165,0.6)] dark:border-[rgba(182,193,207,0.3)] dark:bg-[rgba(88,102,119,0.62)]'
                  : 'border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)]'
              }`}
              onClick={() =>
                setDevices((current) =>
                  current.map((entry) => (entry.id === device.id ? { ...entry, on: !entry.on } : entry)),
                )
              }
              type="button"
            >
              <span
                className={`block h-4 w-4 rounded-full bg-[rgba(255,247,242,0.92)] transition-transform dark:bg-[rgba(238,218,205,0.82)] ${
                  device.on ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </article>
        ))}
      </div>
    </div>
  )
}
