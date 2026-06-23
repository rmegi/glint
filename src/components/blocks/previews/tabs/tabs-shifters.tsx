import { useState } from 'react'

const glassPanel = 'preview-panel p-3'

const softText = 'preview-copy'

const titleText = 'preview-title'

export const TabsShifters = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'integrations' | 'activity'>('overview')

  const tabCopy = {
    overview: 'Workspace performance has increased by 12% this week.',
    integrations: 'Connected apps: Stripe, Slack, GitHub, and Notion.',
    activity: 'Recent actions include 8 component updates and 3 deployments.',
  }

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Tabs</h3>
      <div className="preview-segmented inline-flex p-1">
        {(['overview', 'integrations', 'activity'] as const).map((tab) => (
          <button
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wide ${
              activeTab === tab ? 'preview-surface-active' : 'preview-muted-copy'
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
