import { useState } from 'react'
const glassPanel = 'preview-panel p-3'

const titleText = 'preview-title'

const dashboardNavItems = ['Overview', 'Analytics', 'Orders', 'Settings']

export const DashboardSidebarShifters = () => {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [activeNav, setActiveNav] = useState('Overview')

  return (
    <div className="grid grid-cols-[auto_1fr] preview-surface-inactive overflow-hidden rounded-2xl">
      <aside className={`grid gap-1 border-r border-[rgba(233,214,202,0.32)] bg-[rgba(245,234,226,0.34)] p-2 dark:border-[rgba(168,179,193,0.2)] dark:bg-[rgba(34,39,47,0.58)] ${isCollapsed ? 'w-14' : 'w-32'}`}>
        <button className="rounded-lg px-2 py-1 text-[10px] font-semibold uppercase tracking-wide preview-muted-copy" onClick={() => setIsCollapsed((value) => !value)} type="button">
          {isCollapsed ? 'Expand' : 'Collapse'}
        </button>
        {dashboardNavItems.map((item) => (
          <button
            className={`rounded-lg px-2 py-1 text-left text-xs font-medium ${
              activeNav === item
                ? 'bg-[rgba(245,234,226,0.6)] text-[rgba(73,55,49,0.9)] dark:bg-[rgba(48,55,65,0.72)] dark:text-[rgba(233,238,244,0.9)]'
                : 'text-slate-600 dark:text-slate-300'
            }`}
            key={item}
            onClick={() => setActiveNav(item)}
            type="button"
          >
            {isCollapsed ? item[0] : item}
          </button>
        ))}
      </aside>
      <div className="grid gap-2 p-3">
        <h3 className={titleText}>{activeNav}</h3>
        <div className="grid grid-cols-2 gap-2">
          <div className={glassPanel}>
            <p className="text-xs preview-muted-copy">Revenue</p>
            <strong className="text-base preview-strong">$92.4K</strong>
          </div>
          <div className={glassPanel}>
            <p className="text-xs preview-muted-copy">Orders</p>
            <strong className="text-base preview-strong">1,248</strong>
          </div>
        </div>
      </div>
    </div>
  )
}
