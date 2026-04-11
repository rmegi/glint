import { useState } from 'react'

const glassPanel =
  'rounded-2xl border border-[rgba(238,223,211,0.45)] bg-[rgba(223,205,193,0.38)] p-3 shadow-[0_20px_36px_-30px_rgba(70,53,45,0.35)] backdrop-blur-[18px] dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(31,36,43,0.62)]'

const softText = 'text-sm text-[rgba(96,75,68,0.78)] dark:text-[rgba(203,214,226,0.76)]'

const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

export const TabsPreview = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'integrations' | 'activity'>('overview')

  const tabCopy = {
    overview: 'Workspace performance has increased by 12% this week.',
    integrations: 'Connected apps: Stripe, Slack, GitHub, and Notion.',
    activity: 'Recent actions include 8 component updates and 3 deployments.',
  }

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Tabs</h3>
      <div className="inline-flex rounded-xl border border-[rgba(228,210,198,0.45)] bg-[rgba(225,206,193,0.35)] p-1 backdrop-blur-[18px] dark:border-[rgba(174,186,200,0.26)] dark:bg-[rgba(39,45,53,0.56)]">
        {(['overview', 'integrations', 'activity'] as const).map((tab) => (
          <button
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wide ${
              activeTab === tab ? 'bg-[rgba(247,239,233,0.68)] text-[rgba(77,58,52,0.9)] dark:bg-[rgba(58,66,77,0.7)] dark:text-[rgba(236,241,247,0.92)]' : 'text-slate-500 dark:text-slate-400'
            }`}
            key={tab}
            onClick={() => setActiveTab(tab)}
            type="button"
          >
            {tab}
          </button>
        ))}
      </div>
      <div className={glassPanel}>
        <p className={softText}>{tabCopy[activeTab]}</p>
      </div>
    </div>
  )
}
