import { useMemo, useState } from 'react'
const titleText = 'preview-title'

type BillingCycle = 'monthly' | 'yearly'

type Plan = 'starter' | 'team' | 'pro'

const planMap = {
  starter: { label: 'Starter', monthly: 19 },
  team: { label: 'Team', monthly: 49 },
  pro: { label: 'Pro', monthly: 99 },
} as const

export const PricingPickerShifters = () => {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly')
  const [selectedPlan, setSelectedPlan] = useState<Plan>('team')

  const activePlan = useMemo(() => planMap[selectedPlan], [selectedPlan])
  const activePrice = billingCycle === 'monthly' ? activePlan.monthly : Math.round(activePlan.monthly * 10.2)

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Plan Selector</h3>
      <div className="preview-segmented inline-flex p-1">
        {(['monthly', 'yearly'] as const).map((cycle) => (
          <button
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wide ${
              billingCycle === cycle
                ? 'preview-surface-active'
                : 'preview-muted-copy'
            }`}
            key={cycle}
            onClick={() => setBillingCycle(cycle)}
            type="button"
          >
            {cycle}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2">
        {(Object.keys(planMap) as Plan[]).map((planKey) => (
          <button
            className={`rounded-xl border px-2 py-2 text-xs font-semibold ${
              selectedPlan === planKey
                ? 'preview-surface-active'
                : 'preview-surface-inactive'
            }`}
            key={planKey}
            onClick={() => setSelectedPlan(planKey)}
            type="button"
          >
            {planMap[planKey].label}
          </button>
        ))}
      </div>
      <p className="text-3xl font-semibold tracking-tight preview-strong">
        ${activePrice}
        <span className="ml-1 text-sm font-medium preview-muted-copy">/{billingCycle === 'monthly' ? 'month' : 'year'}</span>
      </p>
    </div>
  )
}
