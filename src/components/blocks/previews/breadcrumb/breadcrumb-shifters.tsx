import { useState } from 'react'
const titleText = 'preview-title'

const breadcrumbPaths = ['Dashboard', 'Components', 'Blocks', 'Command Menu']

export const BreadcrumbShifters = () => {
  const [activeIndex, setActiveIndex] = useState(2)

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Breadcrumb</h3>
      <nav className="flex flex-wrap items-center gap-1">
        {breadcrumbPaths.map((path, index) => (
          <div className="inline-flex items-center gap-1" key={path}>
            <button
              className={`rounded-lg border px-2 py-1 text-xs font-semibold ${
                activeIndex === index
                  ? 'preview-surface-active'
                  : 'border-transparent preview-muted-copy'
              }`}
              onClick={() => setActiveIndex(index)}
              type="button"
            >
              {path}
            </button>
            {index < breadcrumbPaths.length - 1 && <span className="text-xs text-slate-400">/</span>}
          </div>
        ))}
      </nav>
    </div>
  )
}
