import { useState } from 'react'
const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

const breadcrumbPaths = ['Dashboard', 'Components', 'Blocks', 'Command Menu']

export const BreadcrumbPreview = () => {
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
                  ? 'border-[rgba(233,214,202,0.6)] bg-[rgba(245,234,226,0.58)] text-[rgba(73,55,49,0.9)] dark:border-[rgba(186,197,211,0.34)] dark:bg-[rgba(48,55,65,0.72)] dark:text-[rgba(233,238,244,0.9)]'
                  : 'border-transparent text-slate-500 dark:text-slate-400'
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
