import { useState } from 'react'

const softText = 'preview-copy'

const titleText = 'preview-title'

const glassToggleBase = 'rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all duration-200'

const glassToggleActive =
  'preview-surface-active'

const glassToggleInactive =
  'preview-surface-inactive'

const filterOptions = ['Glass', 'Dashboard', 'Widget', 'Form', 'Analytics', 'Compact']

export const FilterChipsShifters = () => {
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
