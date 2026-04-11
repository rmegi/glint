import { useState } from 'react'

const softText = 'text-sm text-[rgba(96,75,68,0.78)] dark:text-[rgba(203,214,226,0.76)]'

const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

const glassToggleBase = 'rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all duration-200'

const glassToggleActive =
  'border-[rgba(233,214,202,0.6)] bg-[rgba(245,234,226,0.58)] text-[rgba(73,55,49,0.9)] dark:border-[rgba(186,197,211,0.34)] dark:bg-[rgba(48,55,65,0.72)] dark:text-[rgba(233,238,244,0.9)]'

const glassToggleInactive =
  'border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] text-[rgba(96,75,68,0.76)] dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)] dark:text-[rgba(197,208,220,0.74)]'

const filterOptions = ['Glass', 'Dashboard', 'Widget', 'Form', 'Analytics', 'Compact']

export const FilterChipsPreview = () => {
  const [activeFilters, setActiveFilters] = useState<string[]>(['Glass', 'Widget'])

  const toggleFilter = (filter: string) => {
    setActiveFilters((current) =>
      current.includes(filter) ? current.filter((entry) => entry !== filter) : [...current, filter],
    )
  }

  return (
    <div className="grid gap-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className={titleText}>Filter Chips</h3>
        <button
          className={`${glassToggleBase} ${glassToggleInactive}`}
          onClick={() => setActiveFilters([])}
          type="button"
        >
          Clear
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {filterOptions.map((filter) => {
          const active = activeFilters.includes(filter)
          return (
            <button
              className={`${glassToggleBase} ${active ? glassToggleActive : glassToggleInactive}`}
              key={filter}
              onClick={() => toggleFilter(filter)}
              type="button"
            >
              {filter}
            </button>
          )
        })}
      </div>
      <p className={softText}>Selected: {activeFilters.length ? activeFilters.join(', ') : 'None'}</p>
    </div>
  )
}
