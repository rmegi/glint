import { useState } from 'react'
const titleText = 'preview-title'

const widgetCardClass = 'preview-widget relative overflow-hidden rounded-[1.75rem] p-4 transition-all duration-200 ease-out'

const glassToggleActive = 'preview-surface-active'

const glassToggleInactive = 'preview-surface-inactive'

const settingsTilesInitial = [
  { id: 'john-snow-wifi', label: 'Wi-Fi', enabled: true },
  { id: 'john-snow-bluetooth', label: 'Bluetooth', enabled: true },
  { id: 'john-snow-focus', label: 'Focus', enabled: false },
  { id: 'john-snow-airdrop', label: 'AirDrop', enabled: false },
]

export const QuickSettingsPanelShifters = () => {
  const [settings, setSettings] = useState(settingsTilesInitial)
  const [brightness, setBrightness] = useState(62)

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Quick Settings Panel</h3>
      <article className={widgetCardClass}>
        <div className="grid grid-cols-2 gap-2">
          {settings.map((setting) => (
            <button
              className={`rounded-2xl border px-3 py-3 text-left transition-all duration-200 ${
                setting.enabled ? glassToggleActive : glassToggleInactive
              }`}
              key={setting.id}
              onClick={() =>
                setSettings((current) =>
                  current.map((entry) => (entry.id === setting.id ? { ...entry, enabled: !entry.enabled } : entry)),
                )
              }
              type="button"
            >
              <p className="text-sm font-semibold">{setting.label}</p>
              <p className="text-[11px] opacity-80">{setting.enabled ? 'On' : 'Off'}</p>
            </button>
          ))}
        </div>
        <div className="mt-3 preview-surface-inactive rounded-2xl p-3">
          <div className="mb-2 flex items-center justify-between text-xs preview-muted-copy">
            <span>Brightness</span>
            <span>{brightness}%</span>
          </div>
          <input
            className="w-full accent-[rgba(165,126,110,0.8)]"
            max={100}
            min={0}
            onChange={(event) => setBrightness(Number(event.target.value))}
            type="range"
            value={brightness}
          />
        </div>
      </article>
    </div>
  )
}
