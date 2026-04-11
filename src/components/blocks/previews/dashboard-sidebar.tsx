import { useState } from 'react'
const glassPanel =
  'rounded-2xl border border-[rgba(238,223,211,0.45)] bg-[rgba(223,205,193,0.38)] p-3 shadow-[0_20px_36px_-30px_rgba(70,53,45,0.35)] backdrop-blur-[18px] dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(31,36,43,0.62)]'

const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

const dashboardNavItems = ['Overview', 'Analytics', 'Orders', 'Settings']

export const DashboardSidebarPreview = () => {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [activeNav, setActiveNav] = useState('Overview')

  return (
    <div className="grid grid-cols-[auto_1fr] overflow-hidden rounded-2xl border border-[rgba(233,214,202,0.38)] dark:border-[rgba(173,184,197,0.24)]">
      <aside className={`grid gap-1 border-r border-[rgba(233,214,202,0.32)] bg-[rgba(245,234,226,0.34)] p-2 dark:border-[rgba(168,179,193,0.2)] dark:bg-[rgba(34,39,47,0.58)] ${isCollapsed ? 'w-14' : 'w-32'}`}>
        <button className="rounded-lg px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400" onClick={() => setIsCollapsed((value) => !value)} type="button">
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
            <p className="text-xs text-slate-500 dark:text-slate-400">Revenue</p>
            <strong className="text-base text-slate-900 dark:text-slate-100">$92.4K</strong>
          </div>
          <div className={glassPanel}>
            <p className="text-xs text-slate-500 dark:text-slate-400">Orders</p>
            <strong className="text-base text-slate-900 dark:text-slate-100">1,248</strong>
          </div>
        </div>
      </div>
    </div>
  )
}
