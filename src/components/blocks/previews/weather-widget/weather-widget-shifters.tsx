import { useState } from 'react'
const glassPanel = 'preview-panel p-3'

const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

const widgetCardClass = 'preview-widget relative overflow-hidden rounded-[1.75rem] p-4 transition-all duration-200 ease-out'

const glassToggleBase = 'rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all duration-200'

const glassToggleActive = 'preview-surface-active'

const glassToggleInactive = 'preview-surface-inactive'

const cityWeatherOptions = [
  { id: 'winterfell', city: 'Winterfell', temp: 47, condition: 'Cloudy', forecast: [44, 46, 49] },
  { id: 'dragonstone', city: 'Dragonstone', temp: 62, condition: 'Sunny', forecast: [60, 63, 65] },
  { id: 'kings-landing', city: 'King’s Landing', temp: 58, condition: 'Windy', forecast: [57, 59, 60] },
]

export const WeatherWidgetShifters = () => {
  const [activeCityId, setActiveCityId] = useState(cityWeatherOptions[0].id)
  const activeCity = cityWeatherOptions.find((city) => city.id === activeCityId) ?? cityWeatherOptions[0]

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Weather Widget</h3>
      <article className={widgetCardClass}>
        <p className="text-xs preview-muted-copy">{activeCity.city}</p>
        <p className="mt-1 text-4xl font-medium tracking-tight text-[rgba(73,55,49,0.9)] dark:text-[rgba(233,238,244,0.9)]">
          {activeCity.temp}°
        </p>
        <p className="mt-1 text-sm text-[rgba(97,77,71,0.75)] dark:text-[rgba(194,206,218,0.72)]">{activeCity.condition}</p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {activeCity.forecast.map((value, index) => (
            <div className={glassPanel} key={`${activeCity.id}-${index}`}>
              <p className="text-[10px] preview-muted-copy">+{index + 1}d</p>
              <p className="text-sm font-semibold preview-strong">{value}°</p>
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
