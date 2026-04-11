import { useState } from 'react'
const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

const widgetCardClass =
  'relative overflow-hidden rounded-[1.75rem] border border-[rgba(238,223,211,0.45)] bg-[rgba(173,149,132,0.28)] p-4 shadow-[0_22px_38px_-30px_rgba(70,53,45,0.45)] backdrop-blur-[20px] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[rgba(245,232,222,0.58)] hover:shadow-[0_28px_42px_-28px_rgba(76,58,49,0.52)] active:translate-y-0 active:shadow-[inset_0_2px_8px_rgba(72,54,47,0.2)] dark:border-[rgba(180,192,206,0.3)] dark:bg-[rgba(31,36,43,0.62)]'

const glassToggleActive =
  'border-[rgba(233,214,202,0.6)] bg-[rgba(245,234,226,0.58)] text-[rgba(73,55,49,0.9)] dark:border-[rgba(186,197,211,0.34)] dark:bg-[rgba(48,55,65,0.72)] dark:text-[rgba(233,238,244,0.9)]'

const glassToggleInactive =
  'border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] text-[rgba(96,75,68,0.76)] dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)] dark:text-[rgba(197,208,220,0.74)]'

const settingsTilesInitial = [
  { id: 'john-snow-wifi', label: 'Wi-Fi', enabled: true },
  { id: 'john-snow-bluetooth', label: 'Bluetooth', enabled: true },
  { id: 'john-snow-focus', label: 'Focus', enabled: false },
  { id: 'john-snow-airdrop', label: 'AirDrop', enabled: false },
]

export const QuickSettingsPanelPreview = () => {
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
        <div className="mt-3 rounded-2xl border border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.34)] p-3 dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)]">
          <div className="mb-2 flex items-center justify-between text-xs text-[rgba(99,76,70,0.72)] dark:text-[rgba(186,199,212,0.68)]">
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
