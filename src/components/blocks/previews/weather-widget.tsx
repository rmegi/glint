import { useState } from 'react'
const glassPanel =
  'rounded-2xl border border-[rgba(238,223,211,0.45)] bg-[rgba(223,205,193,0.38)] p-3 shadow-[0_20px_36px_-30px_rgba(70,53,45,0.35)] backdrop-blur-[18px] dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(31,36,43,0.62)]'

const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

const widgetCardClass =
  'relative overflow-hidden rounded-[1.75rem] border border-[rgba(238,223,211,0.45)] bg-[rgba(173,149,132,0.28)] p-4 shadow-[0_22px_38px_-30px_rgba(70,53,45,0.45)] backdrop-blur-[20px] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[rgba(245,232,222,0.58)] hover:shadow-[0_28px_42px_-28px_rgba(76,58,49,0.52)] active:translate-y-0 active:shadow-[inset_0_2px_8px_rgba(72,54,47,0.2)] dark:border-[rgba(180,192,206,0.3)] dark:bg-[rgba(31,36,43,0.62)]'

const glassToggleBase = 'rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all duration-200'

const glassToggleActive =
  'border-[rgba(233,214,202,0.6)] bg-[rgba(245,234,226,0.58)] text-[rgba(73,55,49,0.9)] dark:border-[rgba(186,197,211,0.34)] dark:bg-[rgba(48,55,65,0.72)] dark:text-[rgba(233,238,244,0.9)]'

const glassToggleInactive =
  'border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] text-[rgba(96,75,68,0.76)] dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)] dark:text-[rgba(197,208,220,0.74)]'

const cityWeatherOptions = [
  { id: 'winterfell', city: 'Winterfell', temp: 47, condition: 'Cloudy', forecast: [44, 46, 49] },
  { id: 'dragonstone', city: 'Dragonstone', temp: 62, condition: 'Sunny', forecast: [60, 63, 65] },
  { id: 'kings-landing', city: 'King’s Landing', temp: 58, condition: 'Windy', forecast: [57, 59, 60] },
]

export const WeatherWidgetPreview = () => {
  const [activeCityId, setActiveCityId] = useState(cityWeatherOptions[0].id)
  const activeCity = cityWeatherOptions.find((city) => city.id === activeCityId) ?? cityWeatherOptions[0]

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Weather Widget</h3>
      <article className={widgetCardClass}>
        <p className="text-xs text-[rgba(99,76,70,0.72)] dark:text-[rgba(186,199,212,0.68)]">{activeCity.city}</p>
        <p className="mt-1 text-4xl font-medium tracking-tight text-[rgba(73,55,49,0.9)] dark:text-[rgba(233,238,244,0.9)]">
          {activeCity.temp}°
        </p>
        <p className="mt-1 text-sm text-[rgba(97,77,71,0.75)] dark:text-[rgba(194,206,218,0.72)]">{activeCity.condition}</p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {activeCity.forecast.map((value, index) => (
            <div className={glassPanel} key={`${activeCity.id}-${index}`}>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">+{index + 1}d</p>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{value}°</p>
            </div>
          ))}
        </div>
      </article>
      <div className="flex flex-wrap gap-2">
        {cityWeatherOptions.map((city) => (
          <button
            className={`${glassToggleBase} ${activeCityId === city.id ? glassToggleActive : glassToggleInactive}`}
            key={city.id}
            onClick={() => setActiveCityId(city.id)}
            type="button"
          >
            {city.city}
          </button>
        ))}
      </div>
    </div>
  )
}
