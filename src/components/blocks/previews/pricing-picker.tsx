import { useMemo, useState } from 'react'
const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

type BillingCycle = 'monthly' | 'yearly'

type Plan = 'starter' | 'team' | 'pro'

const planMap = {
  starter: { label: 'Starter', monthly: 19 },
  team: { label: 'Team', monthly: 49 },
  pro: { label: 'Pro', monthly: 99 },
} as const

export const PricingPickerPreview = () => {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly')
  const [selectedPlan, setSelectedPlan] = useState<Plan>('team')

  const activePlan = useMemo(() => planMap[selectedPlan], [selectedPlan])
  const activePrice = billingCycle === 'monthly' ? activePlan.monthly : Math.round(activePlan.monthly * 10.2)

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Plan Selector</h3>
      <div className="inline-flex rounded-xl border border-[rgba(228,210,198,0.45)] bg-[rgba(225,206,193,0.35)] p-1 backdrop-blur-[18px] dark:border-[rgba(174,186,200,0.26)] dark:bg-[rgba(39,45,53,0.56)]">
        {(['monthly', 'yearly'] as const).map((cycle) => (
          <button
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wide ${
              billingCycle === cycle
                ? 'bg-[rgba(247,239,233,0.68)] text-[rgba(77,58,52,0.9)] dark:bg-[rgba(58,66,77,0.7)] dark:text-[rgba(236,241,247,0.92)]'
                : 'text-slate-500 dark:text-slate-400'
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
                ? 'border-[rgba(233,214,202,0.6)] bg-[rgba(245,234,226,0.58)] text-[rgba(73,55,49,0.9)] dark:border-[rgba(186,197,211,0.34)] dark:bg-[rgba(48,55,65,0.72)] dark:text-[rgba(233,238,244,0.9)]'
                : 'border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] text-[rgba(96,75,68,0.76)] dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)] dark:text-[rgba(197,208,220,0.74)]'
            }`}
            key={planKey}
            onClick={() => setSelectedPlan(planKey)}
            type="button"
          >
            {planMap[planKey].label}
          </button>
        ))}
      </div>
      <p className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
        ${activePrice}
        <span className="ml-1 text-sm font-medium text-slate-500 dark:text-slate-400">/{billingCycle === 'monthly' ? 'month' : 'year'}</span>
      </p>
    </div>
  )
}
