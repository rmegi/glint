import { useEffect, useMemo, useState } from 'react'
import { Button } from '../ui/Button'

const glassPanel =
  'rounded-2xl border border-white/35 bg-white/45 p-3 backdrop-blur-xl dark:border-white/15 dark:bg-slate-900/45'
const softText = 'text-sm text-slate-600 dark:text-slate-300'
const titleText = 'text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100'
const inputClass =
  'w-full rounded-xl border border-white/40 bg-white/55 px-3 py-2 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-500/80 focus:border-sky-400/70 focus:ring-2 focus:ring-sky-300/40 dark:border-white/20 dark:bg-slate-900/45 dark:text-slate-100 dark:placeholder:text-slate-400/80 dark:focus:ring-sky-700/40'

export const NewsletterSignupPreview = () => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  return (
    <form
      className="grid max-w-md gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        if (email.trim()) {
          setSubmitted(true)
        }
      }}
    >
      <h3 className={titleText}>Weekly Product Notes</h3>
      <p className={softText}>One clean UI pattern every Thursday.</p>
      <input className={inputClass} onChange={(event) => setEmail(event.target.value)} placeholder="name@studio.com" value={email} />
      <Button variant="primary">Subscribe</Button>
      {submitted && <p className="text-sm font-medium text-sky-700 dark:text-sky-300">Subscribed successfully.</p>}
    </form>
  )
}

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
      <div className="inline-flex rounded-xl border border-white/35 bg-white/50 p-1 dark:border-white/20 dark:bg-slate-900/45">
        {(['monthly', 'yearly'] as const).map((cycle) => (
          <button
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wide ${
              billingCycle === cycle
                ? 'bg-white/80 text-slate-900 dark:bg-slate-800/70 dark:text-slate-100'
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
                ? 'border-sky-400/60 bg-sky-100/70 text-slate-900 dark:border-sky-500/45 dark:bg-sky-900/35 dark:text-slate-100'
                : 'border-white/35 bg-white/50 text-slate-600 dark:border-white/20 dark:bg-slate-900/45 dark:text-slate-300'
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

type Task = { id: string; done: boolean; title: string }

const initialTasks: Task[] = [
  { id: 'spacing', done: true, title: 'Define spacing scale' },
  { id: 'button', done: false, title: 'Finalize button variants' },
  { id: 'docs', done: false, title: 'Publish block documentation' },
]

export const TaskPanelPreview = () => {
  const [tasks, setTasks] = useState(initialTasks)

  const toggleTask = (id: string) => {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, done: !task.done } : task)))
  }

  const completedCount = tasks.filter((task) => task.done).length

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Release Checklist</h3>
      <p className={softText}>
        {completedCount}/{tasks.length} tasks complete
      </p>
      <ul className="grid gap-2">
        {tasks.map((task) => (
          <li className={glassPanel} key={task.id}>
            <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
              <input checked={task.done} onChange={() => toggleTask(task.id)} type="checkbox" />
              <span>{task.title}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}

export const SignInCardPreview = () => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)

  return (
    <form className="grid max-w-md gap-3" onSubmit={(event) => event.preventDefault()}>
      <h3 className={titleText}>Sign In</h3>
      <input className={inputClass} placeholder="name@company.com" type="email" />
      <div className="grid gap-2">
        <input className={inputClass} placeholder="••••••••" type={isPasswordVisible ? 'text' : 'password'} />
        <button
          className="w-fit rounded-lg border border-white/35 bg-white/55 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:border-white/20 dark:bg-slate-900/45 dark:text-slate-300"
          onClick={() => setIsPasswordVisible((value) => !value)}
          type="button"
        >
          {isPasswordVisible ? 'Hide' : 'Show'}
        </button>
      </div>
      <Button variant="primary">Continue</Button>
    </form>
  )
}

const initialNotifications = [
  { id: 'marketing', label: 'Marketing updates', enabled: true },
  { id: 'comments', label: 'Comment activity', enabled: true },
  { id: 'deployments', label: 'Deployment alerts', enabled: false },
]

export const NotificationSettingsPreview = () => {
  const [items, setItems] = useState(initialNotifications)

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Notification Settings</h3>
      <ul className="grid gap-2">
        {items.map((item) => (
          <li className={`${glassPanel} flex items-center justify-between`} key={item.id}>
            <span className="text-sm text-slate-700 dark:text-slate-200">{item.label}</span>
            <button
              className={`h-6 w-11 rounded-full border p-0.5 transition-all ${
                item.enabled
                  ? 'border-sky-400/60 bg-sky-400/45 dark:border-sky-500/50 dark:bg-sky-500/30'
                  : 'border-white/35 bg-white/55 dark:border-white/20 dark:bg-slate-900/45'
              }`}
              onClick={() =>
                setItems((current) =>
                  current.map((entry) => (entry.id === item.id ? { ...entry, enabled: !entry.enabled } : entry)),
                )
              }
              type="button"
            >
              <span
                className={`block h-4 w-4 rounded-full bg-white transition-transform dark:bg-slate-200 ${
                  item.enabled ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

const finishOptions = ['Silver', 'Graphite', 'Blue']
const storageOptions = ['256GB', '512GB', '1TB']

export const ProductConfiguratorPreview = () => {
  const [finish, setFinish] = useState(finishOptions[0])
  const [storage, setStorage] = useState(storageOptions[1])

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Product Configurator</h3>
      <div className="grid gap-2">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">Finish</p>
        <div className="flex flex-wrap gap-2">
          {finishOptions.map((option) => (
            <button
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                finish === option
                  ? 'border-sky-400/60 bg-sky-100/70 text-slate-900 dark:border-sky-500/45 dark:bg-sky-900/35 dark:text-slate-100'
                  : 'border-white/35 bg-white/50 text-slate-600 dark:border-white/20 dark:bg-slate-900/45 dark:text-slate-300'
              }`}
              key={option}
              onClick={() => setFinish(option)}
              type="button"
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-2">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">Storage</p>
        <div className="flex flex-wrap gap-2">
          {storageOptions.map((option) => (
            <button
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                storage === option
                  ? 'border-sky-400/60 bg-sky-100/70 text-slate-900 dark:border-sky-500/45 dark:bg-sky-900/35 dark:text-slate-100'
                  : 'border-white/35 bg-white/50 text-slate-600 dark:border-white/20 dark:bg-slate-900/45 dark:text-slate-300'
              }`}
              key={option}
              onClick={() => setStorage(option)}
              type="button"
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export const AnalyticsOverviewPreview = () => {
  const [period, setPeriod] = useState<'week' | 'month'>('week')
  const metrics = period === 'week' ? [36, 58, 41, 64] : [42, 66, 59, 82]

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Analytics Overview</h3>
      <div className="inline-flex rounded-xl border border-white/35 bg-white/50 p-1 dark:border-white/20 dark:bg-slate-900/45">
        {(['week', 'month'] as const).map((entry) => (
          <button
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wide ${
              period === entry
                ? 'bg-white/80 text-slate-900 dark:bg-slate-800/70 dark:text-slate-100'
                : 'text-slate-500 dark:text-slate-400'
            }`}
            key={entry}
            onClick={() => setPeriod(entry)}
            type="button"
          >
            {entry}
          </button>
        ))}
      </div>
      <div className="grid min-h-28 grid-cols-4 items-end gap-2">
        {metrics.map((value, index) => (
          <div className="grid justify-items-center gap-1" key={`${period}-${index}`}>
            <div className="w-full rounded-md border border-sky-400/45 bg-gradient-to-b from-sky-300 to-sky-600" style={{ height: `${value}%` }} />
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">Q{index + 1}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const weekdays = [
  { day: 'Mon', date: '14' },
  { day: 'Tue', date: '15' },
  { day: 'Wed', date: '16' },
  { day: 'Thu', date: '17' },
  { day: 'Fri', date: '18' },
]

export const CalendarStripPreview = () => {
  const [selectedDate, setSelectedDate] = useState('16')

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Weekly Schedule</h3>
      <div className="grid grid-cols-5 gap-2">
        {weekdays.map((item) => (
          <button
            className={`rounded-xl border px-1 py-2 ${
              selectedDate === item.date
                ? 'border-sky-400/60 bg-sky-100/70 text-slate-900 dark:border-sky-500/45 dark:bg-sky-900/35 dark:text-slate-100'
                : 'border-white/35 bg-white/50 text-slate-600 dark:border-white/20 dark:bg-slate-900/45 dark:text-slate-300'
            }`}
            key={item.date}
            onClick={() => setSelectedDate(item.date)}
            type="button"
          >
            <span className="block text-[10px] uppercase tracking-wide">{item.day}</span>
            <strong className="text-sm">{item.date}</strong>
          </button>
        ))}
      </div>
    </div>
  )
}

export const QuickActionsPreview = () => {
  const [activeAction, setActiveAction] = useState('Sync')
  const actions = ['Sync', 'Share', 'Export', 'Archive']

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Quick Actions</h3>
      <div className="grid grid-cols-2 gap-2">
        {actions.map((action) => (
          <button
            className={`rounded-xl border px-3 py-2 text-sm font-semibold ${
              activeAction === action
                ? 'border-sky-400/60 bg-sky-100/70 text-slate-900 dark:border-sky-500/45 dark:bg-sky-900/35 dark:text-slate-100'
                : 'border-white/35 bg-white/50 text-slate-600 dark:border-white/20 dark:bg-slate-900/45 dark:text-slate-300'
            }`}
            key={action}
            onClick={() => setActiveAction(action)}
            type="button"
          >
            {action}
          </button>
        ))}
      </div>
      <p className="text-sm text-sky-700 dark:text-sky-300">Last action: {activeAction}</p>
    </div>
  )
}

const dashboardNavItems = ['Overview', 'Analytics', 'Orders', 'Settings']

export const DashboardSidebarPreview = () => {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [activeNav, setActiveNav] = useState('Overview')

  return (
    <div className="grid grid-cols-[auto_1fr] overflow-hidden rounded-2xl border border-white/35 dark:border-white/20">
      <aside className={`grid gap-1 border-r border-white/25 bg-white/45 p-2 dark:border-white/10 dark:bg-slate-900/45 ${isCollapsed ? 'w-14' : 'w-32'}`}>
        <button className="rounded-lg px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400" onClick={() => setIsCollapsed((value) => !value)} type="button">
          {isCollapsed ? 'Expand' : 'Collapse'}
        </button>
        {dashboardNavItems.map((item) => (
          <button
            className={`rounded-lg px-2 py-1 text-left text-xs font-medium ${
              activeNav === item
                ? 'bg-sky-100/75 text-slate-900 dark:bg-sky-900/35 dark:text-slate-100'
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

const commandItems = ['Dashboard', 'Billing', 'Team Settings', 'Create Component', 'Invite Member']

export const CommandPalettePreview = () => {
  const [query, setQuery] = useState('')
  const filteredItems = commandItems.filter((item) => item.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Command Palette</h3>
      <input className={inputClass} onChange={(event) => setQuery(event.target.value)} placeholder="Type a command..." value={query} />
      <div className="grid gap-2">
        {filteredItems.map((item) => (
          <button className={`${glassPanel} text-left text-sm text-slate-700 dark:text-slate-200`} key={item} type="button">
            {item}
          </button>
        ))}
      </div>
    </div>
  )
}

type TableSort = 'name' | 'status'

const tableRows = [
  { id: 'ord-1042', name: 'Ari Cohen', status: 'Paid', total: '$320' },
  { id: 'ord-1043', name: 'Dana Levi', status: 'Pending', total: '$128' },
  { id: 'ord-1044', name: 'Noam Bar', status: 'Refunded', total: '$74' },
]

export const DataTablePreview = () => {
  const [sortBy, setSortBy] = useState<TableSort>('name')

  const sortedRows = [...tableRows].sort((left, right) => {
    if (sortBy === 'name') {
      return left.name.localeCompare(right.name)
    }

    return left.status.localeCompare(right.status)
  })

  return (
    <div className="grid gap-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className={titleText}>Data Table</h3>
        <div className="inline-flex rounded-xl border border-white/35 bg-white/50 p-1 dark:border-white/20 dark:bg-slate-900/45">
          <button className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${sortBy === 'name' ? 'bg-white/80 dark:bg-slate-800/70' : ''}`} onClick={() => setSortBy('name')} type="button">
            Name
          </button>
          <button className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${sortBy === 'status' ? 'bg-white/80 dark:bg-slate-800/70' : ''}`} onClick={() => setSortBy('status')} type="button">
            Status
          </button>
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl border border-white/35 dark:border-white/20">
        <table className="w-full text-left text-xs">
          <thead className="bg-white/60 text-slate-500 dark:bg-slate-900/55 dark:text-slate-400">
            <tr>
              <th className="px-2 py-2">Order</th>
              <th className="px-2 py-2">Customer</th>
              <th className="px-2 py-2">Status</th>
              <th className="px-2 py-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {sortedRows.map((row) => (
              <tr className="border-t border-white/20 text-slate-700 dark:border-white/10 dark:text-slate-200" key={row.id}>
                <td className="px-2 py-2">{row.id}</td>
                <td className="px-2 py-2">{row.name}</td>
                <td className="px-2 py-2">{row.status}</td>
                <td className="px-2 py-2">{row.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export const SplitLoginPreview = () => {
  const [rememberMe, setRememberMe] = useState(true)

  return (
    <div className="grid overflow-hidden rounded-2xl border border-white/35 dark:border-white/20 sm:grid-cols-2">
      <section className="grid content-center gap-2 border-b border-white/20 bg-white/50 p-4 dark:border-white/10 dark:bg-slate-900/45 sm:border-b-0 sm:border-r">
        <p className="text-sm text-slate-500 dark:text-slate-400">Glint Cloud</p>
        <h3 className={titleText}>Welcome back</h3>
      </section>
      <form className="grid gap-3 p-4" onSubmit={(event) => event.preventDefault()}>
        <input className={inputClass} placeholder="name@studio.com" type="email" />
        <input className={inputClass} placeholder="••••••••" type="password" />
        <label className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
          <input checked={rememberMe} onChange={() => setRememberMe((value) => !value)} type="checkbox" />
          <span>Remember this device</span>
        </label>
        <Button variant="primary">Sign in</Button>
      </form>
    </div>
  )
}

const accordionItems = [
  { id: 'shipping', title: 'Shipping policy', body: 'Standard shipping arrives in 3-5 business days.' },
  { id: 'returns', title: 'Returns', body: 'Returns are accepted within 30 days.' },
  { id: 'support', title: 'Support', body: 'Support is available over chat and email.' },
]

export const AccordionPreview = () => {
  const [openItem, setOpenItem] = useState('shipping')

  return (
    <div className="grid gap-2">
      <h3 className={titleText}>Accordion</h3>
      {accordionItems.map((item) => (
        <section className={glassPanel} key={item.id}>
          <button className="flex w-full items-center justify-between text-left text-sm font-semibold text-slate-800 dark:text-slate-100" onClick={() => setOpenItem((current) => (current === item.id ? '' : item.id))} type="button">
            <span>{item.title}</span>
            <span>{openItem === item.id ? '−' : '+'}</span>
          </button>
          {openItem === item.id && <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.body}</p>}
        </section>
      ))}
    </div>
  )
}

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
      <div className="inline-flex rounded-xl border border-white/35 bg-white/50 p-1 dark:border-white/20 dark:bg-slate-900/45">
        {(['overview', 'integrations', 'activity'] as const).map((tab) => (
          <button
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wide ${
              activeTab === tab ? 'bg-white/80 text-slate-900 dark:bg-slate-800/70 dark:text-slate-100' : 'text-slate-500 dark:text-slate-400'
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

export const AlertDialogPreview = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [didArchive, setDidArchive] = useState(false)

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Alert Dialog</h3>
      <Button onClick={() => setIsDialogOpen(true)} variant="secondary">
        Archive project
      </Button>
      {didArchive && <p className="text-sm font-medium text-sky-700 dark:text-sky-300">Project archived.</p>}
      {isDialogOpen && (
        <div className={glassPanel}>
          <p className={softText}>Archive "Acme Landing" permanently?</p>
          <div className="mt-2 flex gap-2">
            <Button onClick={() => setIsDialogOpen(false)} variant="ghost">
              Cancel
            </Button>
            <Button
              onClick={() => {
                setDidArchive(true)
                setIsDialogOpen(false)
              }}
              variant="primary"
            >
              Confirm
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export const DropdownMenuPreview = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [lastAction, setLastAction] = useState('None')

  const menuActions = ['Edit', 'Duplicate', 'Archive']

  return (
    <div className="relative grid gap-3">
      <h3 className={titleText}>Dropdown Menu</h3>
      <button className="w-fit rounded-xl border border-white/40 bg-white/55 px-3 py-2 text-sm font-semibold text-slate-700 dark:border-white/20 dark:bg-slate-900/45 dark:text-slate-100" onClick={() => setIsOpen((value) => !value)} type="button">
        Actions
      </button>
      {isOpen && (
        <div className="absolute left-0 top-20 z-20 grid min-w-40 gap-1 rounded-xl border border-white/35 bg-white/70 p-2 shadow-xl backdrop-blur-xl dark:border-white/20 dark:bg-slate-900/70">
          {menuActions.map((action) => (
            <button
              className="rounded-lg px-3 py-1.5 text-left text-sm text-slate-700 hover:bg-white/70 dark:text-slate-200 dark:hover:bg-slate-800/70"
              key={action}
              onClick={() => {
                setLastAction(action)
                setIsOpen(false)
              }}
              type="button"
            >
              {action}
            </button>
          ))}
        </div>
      )}
      <p className="text-sm text-sky-700 dark:text-sky-300">Last action: {lastAction}</p>
    </div>
  )
}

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
                  ? 'border-sky-400/50 bg-sky-100/70 text-slate-900 dark:border-sky-500/45 dark:bg-sky-900/35 dark:text-slate-100'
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

export const PaginationPreview = () => {
  const totalPages = 8
  const [page, setPage] = useState(3)

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Pagination</h3>
      <div className="flex flex-wrap gap-2">
        <button className="rounded-lg border border-white/35 bg-white/50 px-2.5 py-1 text-xs font-semibold dark:border-white/20 dark:bg-slate-900/45" onClick={() => setPage((current) => Math.max(1, current - 1))} type="button">
          Prev
        </button>
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
          <button
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
              page === pageNumber
                ? 'border-sky-400/50 bg-sky-100/70 text-slate-900 dark:border-sky-500/45 dark:bg-sky-900/35 dark:text-slate-100'
                : 'border-white/35 bg-white/50 text-slate-600 dark:border-white/20 dark:bg-slate-900/45 dark:text-slate-300'
            }`}
            key={pageNumber}
            onClick={() => setPage(pageNumber)}
            type="button"
          >
            {pageNumber}
          </button>
        ))}
        <button className="rounded-lg border border-white/35 bg-white/50 px-2.5 py-1 text-xs font-semibold dark:border-white/20 dark:bg-slate-900/45" onClick={() => setPage((current) => Math.min(totalPages, current + 1))} type="button">
          Next
        </button>
      </div>
    </div>
  )
}

export const CollapsiblePreview = () => {
  const [isExpanded, setIsExpanded] = useState(true)

  return (
    <div className={glassPanel}>
      <button className="flex w-full items-center justify-between text-left text-sm font-semibold text-slate-800 dark:text-slate-100" onClick={() => setIsExpanded((value) => !value)} type="button">
        <span>Deployment notes</span>
        <span>{isExpanded ? 'Hide' : 'Show'}</span>
      </button>
      {isExpanded && (
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Latest deployment includes command palette improvements and table sorting updates.
        </p>
      )}
    </div>
  )
}

const avatarMembers = [
  { id: '1', initials: 'AL', name: 'Ari Levi' },
  { id: '2', initials: 'DN', name: 'Dana Noor' },
  { id: '3', initials: 'RN', name: 'Roi Niv' },
  { id: '4', initials: 'TM', name: 'Tamar M' },
]

export const AvatarStackPreview = () => {
  const [activeMemberId, setActiveMemberId] = useState('1')
  const activeMemberName = avatarMembers.find((member) => member.id === activeMemberId)?.name ?? 'Unknown'

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Avatar Stack</h3>
      <div className="flex gap-2">
        {avatarMembers.map((member) => (
          <button
            className={`h-9 w-9 rounded-full border text-xs font-bold ${
              activeMemberId === member.id
                ? 'border-sky-400/55 bg-sky-100/70 text-slate-900 dark:border-sky-500/45 dark:bg-sky-900/35 dark:text-slate-100'
                : 'border-white/35 bg-white/50 text-slate-600 dark:border-white/20 dark:bg-slate-900/45 dark:text-slate-300'
            }`}
            key={member.id}
            onClick={() => setActiveMemberId(member.id)}
            type="button"
          >
            {member.initials}
          </button>
        ))}
      </div>
      <p className={softText}>Selected member: {activeMemberName}</p>
    </div>
  )
}

export const DatePickerPreview = () => {
  const [selectedDay, setSelectedDay] = useState(14)

  return (
    <div className="grid max-w-xs gap-3">
      <h3 className={titleText}>Date Picker</h3>
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: 30 }, (_, index) => index + 1).map((day) => (
          <button
            className={`rounded-md border py-1 text-xs font-semibold ${
              selectedDay === day
                ? 'border-sky-400/55 bg-sky-100/70 text-slate-900 dark:border-sky-500/45 dark:bg-sky-900/35 dark:text-slate-100'
                : 'border-white/35 bg-white/50 text-slate-600 dark:border-white/20 dark:bg-slate-900/45 dark:text-slate-300'
            }`}
            key={day}
            onClick={() => setSelectedDay(day)}
            type="button"
          >
            {day}
          </button>
        ))}
      </div>
      <p className={softText}>Selected date: May {selectedDay}</p>
    </div>
  )
}

export const SkeletonPreview = () => {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Skeleton</h3>
      <button className="w-fit rounded-xl border border-white/40 bg-white/55 px-3 py-2 text-sm font-semibold text-slate-700 dark:border-white/20 dark:bg-slate-900/45 dark:text-slate-100" onClick={() => setIsLoading((value) => !value)} type="button">
        {isLoading ? 'Show content' : 'Show loading'}
      </button>
      <div className={glassPanel}>
        {isLoading ? (
          <div className="grid gap-2">
            <div className="h-9 w-9 animate-pulse rounded-full bg-white/70 dark:bg-slate-700/70" />
            <div className="h-2 w-1/2 animate-pulse rounded-full bg-white/70 dark:bg-slate-700/70" />
            <div className="h-2 animate-pulse rounded-full bg-white/70 dark:bg-slate-700/70" />
            <div className="h-2 animate-pulse rounded-full bg-white/70 dark:bg-slate-700/70" />
          </div>
        ) : (
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Design sync complete</h4>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">All UI blocks are up to date with the latest component states.</p>
          </div>
        )}
      </div>
    </div>
  )
}

const arWeekdayOptions = [
  { day: '11', label: 'M' },
  { day: '12', label: 'T' },
  { day: '13', label: 'W' },
  { day: '14', label: 'T' },
  { day: '15', label: 'F' },
]

const arAgendaRows = [
  { hour: '6 AM', title: 'Sleep', time: '12:00 - 7:00 AM' },
  { hour: '7 AM', title: 'Gym', time: '7:00 - 8:00 AM' },
  { hour: '9 AM', title: 'Stand up', time: '9:00 - 9:30 AM' },
  { hour: '10 AM', title: 'Product demo', time: '10:00 - 10:30 AM' },
  { hour: '11 AM', title: 'Eng review', time: '11:00 - 11:45 AM' },
]

const arMessageRows = [
  'Alex Kain updated invitation for engineering review.',
  'Cory +3 finalized venue details for mom’s birthday.',
  'Mixpanel report is ready for monthly growth review.',
  'Figma added 4 comments in the Alpha-1 board.',
  'Michelle shared account URL updates for onboarding.',
]

export const ArAssistantDashboardPreview = () => {
  const [selectedDay, setSelectedDay] = useState('13')

  return (
    <div className="grid max-w-3xl gap-3">
      <div className="flex items-center gap-3 rounded-2xl border border-white/35 bg-white/45 p-3 backdrop-blur-xl dark:border-white/15 dark:bg-slate-900/45">
        <span className="h-8 w-8 rounded-full bg-[radial-gradient(circle_at_40%_35%,#e0f2ff_0%,#73b4ff_30%,#5f75ff_62%,rgba(95,117,255,0.2)_100%)] shadow-[0_0_0_6px_rgba(125,180,255,0.15)]" />
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">Senti</p>
          <p className="text-sm text-slate-800 dark:text-slate-100">Good morning Dana, you have 5 meetings & 2 events.</p>
        </div>
      </div>

      <section className="grid gap-3 rounded-3xl border border-white/35 bg-white/40 p-3 backdrop-blur-2xl dark:border-white/15 dark:bg-slate-900/40 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="grid gap-3">
          <div className="grid grid-cols-5 gap-2">
            {arWeekdayOptions.map((item) => (
              <button
                className={`rounded-xl border px-2 py-2 text-center ${
                  selectedDay === item.day
                    ? 'border-sky-400/55 bg-sky-100/70 text-slate-900 dark:border-sky-500/45 dark:bg-sky-900/35 dark:text-slate-100'
                    : 'border-white/35 bg-white/50 text-slate-600 dark:border-white/20 dark:bg-slate-900/45 dark:text-slate-300'
                }`}
                key={item.day}
                onClick={() => setSelectedDay(item.day)}
                type="button"
              >
                <span className="block text-[10px] font-semibold">{item.day}</span>
                <strong className="text-lg leading-none">{item.label}</strong>
              </button>
            ))}
          </div>
          <div className="grid gap-2">
            {arAgendaRows.map((row) => (
              <div className="grid grid-cols-[44px_1fr] items-center gap-2" key={`${row.hour}-${row.title}`}>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{row.hour}</span>
                <div className="rounded-xl border border-white/35 bg-white/50 px-3 py-2 dark:border-white/20 dark:bg-slate-900/45">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{row.title}</p>
                  <small className="text-xs text-slate-500 dark:text-slate-400">{row.time}</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-3">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <article className={glassPanel}>
              <p className="text-xs text-slate-500 dark:text-slate-400">About 2 hours until your first meeting</p>
              <h4 className="mt-1 text-4xl font-medium tracking-tight text-slate-900 dark:text-slate-100">6:49 am</h4>
            </article>
            <article className={glassPanel}>
              <p className="text-xs text-slate-500 dark:text-slate-400">San Francisco</p>
              <h4 className="mt-1 text-4xl font-medium tracking-tight text-slate-900 dark:text-slate-100">72° ☀</h4>
            </article>
          </div>
          <article className={glassPanel}>
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">22 new messages about Product Launch and Mom’s Birthday Party</p>
            <ul className="mt-2 grid max-h-44 gap-1 overflow-auto">
              {arMessageRows.map((row) => (
                <li className="rounded-lg border border-white/30 bg-white/45 px-2.5 py-1.5 text-[11px] text-slate-600 dark:border-white/15 dark:bg-slate-800/45 dark:text-slate-300" key={row}>
                  {row}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </div>
  )
}

const clockCities = [
  { id: 'sf', label: 'San Francisco', timezone: 'America/Los_Angeles' },
  { id: 'tlv', label: 'Tel Aviv', timezone: 'Asia/Jerusalem' },
  { id: 'tokyo', label: 'Tokyo', timezone: 'Asia/Tokyo' },
] as const

const widgetCardClass =
  'relative overflow-hidden rounded-[1.75rem] border border-[rgba(238,223,211,0.45)] bg-[rgba(173,149,132,0.28)] p-4 shadow-[0_22px_38px_-30px_rgba(70,53,45,0.45)] backdrop-blur-[20px] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[rgba(245,232,222,0.58)] hover:shadow-[0_28px_42px_-28px_rgba(76,58,49,0.52)] active:translate-y-0 active:shadow-[inset_0_2px_8px_rgba(72,54,47,0.2)] dark:border-[rgba(218,195,180,0.25)] dark:bg-[rgba(92,74,66,0.42)]'

export const GlassClockPreview = () => {
  const [now, setNow] = useState(() => new Date())
  const [cityId, setCityId] = useState<(typeof clockCities)[number]['id']>('sf')

  useEffect(() => {
    const timerId = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timerId)
  }, [])

  const city = clockCities.find((entry) => entry.id === cityId) ?? clockCities[0]
  const seconds = now.getSeconds()
  const minutes = now.getMinutes()
  const hours = now.getHours() % 12
  const secondAngle = seconds * 6
  const minuteAngle = minutes * 6 + seconds * 0.1
  const hourAngle = hours * 30 + minutes * 0.5
  const timeString = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
    timeZone: city.timezone,
  }).format(now)
  const dateString = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    timeZone: city.timezone,
  }).format(now)

  return (
    <div className="grid max-w-md gap-3">
      <div className="flex items-center justify-between">
        <h3 className={titleText}>Glass Clock</h3>
        <span className="rounded-full border border-[rgba(233,214,202,0.45)] bg-[rgba(245,234,226,0.42)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[rgba(99,76,70,0.74)] dark:border-[rgba(216,191,176,0.24)] dark:bg-[rgba(95,76,68,0.42)] dark:text-[rgba(228,208,196,0.66)]">
          Live
        </span>
      </div>

      <article className={widgetCardClass}>
        <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-white/35 dark:bg-white/15" />
        <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[rgba(105,82,73,0.78)] dark:text-[rgba(231,211,199,0.62)]">
          {city.label}
        </p>
        <p className="mt-1 text-sm text-[rgba(97,77,70,0.78)] dark:text-[rgba(231,211,199,0.66)]">{dateString}</p>

        <div className="mt-4 grid place-items-center">
          <div className="grid h-52 w-52 place-items-center rounded-[1.6rem] bg-[rgba(236,223,212,0.28)] backdrop-blur-[16px] dark:bg-[rgba(125,103,92,0.22)]">
            <div className="relative h-40 w-40 rounded-full bg-[rgba(248,239,231,0.36)] dark:bg-[rgba(163,138,125,0.18)]">
              {Array.from({ length: 12 }, (_, index) => (
                <span
                  className="absolute left-1/2 top-1/2 h-1.5 w-px origin-bottom bg-[rgba(103,79,71,0.34)] dark:bg-[rgba(238,218,205,0.28)]"
                  key={`marker-${index}`}
                  style={{
                    transform: `translate(-50%, -100%) rotate(${index * 30}deg) translateY(-73px)`,
                  }}
                />
              ))}

              {[
                { label: '12', x: '50%', y: '10%' },
                { label: '3', x: '90%', y: '50%' },
                { label: '6', x: '50%', y: '90%' },
                { label: '9', x: '10%', y: '50%' },
              ].map((numeral) => (
                <span
                  className="absolute -translate-x-1/2 -translate-y-1/2 text-[10px] font-medium text-[rgba(99,75,68,0.42)] dark:text-[rgba(235,216,204,0.36)]"
                  key={numeral.label}
                  style={{ left: numeral.x, top: numeral.y }}
                >
                  {numeral.label}
                </span>
              ))}

              <span
                className="absolute left-1/2 top-1/2 h-11 w-px origin-bottom rounded-full bg-[rgba(76,58,52,0.8)] dark:bg-[rgba(242,225,213,0.7)]"
                style={{ transform: `translate(-50%, -100%) rotate(${hourAngle}deg)` }}
              />
              <span
                className="absolute left-1/2 top-1/2 h-[3.8rem] w-px origin-bottom rounded-full bg-[rgba(89,68,61,0.7)] dark:bg-[rgba(239,220,208,0.6)]"
                style={{ transform: `translate(-50%, -100%) rotate(${minuteAngle}deg)` }}
              />
              <span
                className="absolute left-1/2 top-1/2 h-[4.4rem] w-px origin-bottom rounded-full bg-[rgba(120,86,79,0.54)] dark:bg-[rgba(249,228,214,0.44)]"
                style={{ transform: `translate(-50%, -100%) rotate(${secondAngle}deg)` }}
              />
              <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[rgba(104,75,68,0.72)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.24)] dark:bg-[rgba(247,227,214,0.44)]" />
            </div>
          </div>
        </div>

        <p className="mt-3 text-center text-[11px] font-medium tracking-[0.08em] text-[rgba(103,79,71,0.7)] dark:text-[rgba(238,218,205,0.58)]">
          {timeString}
        </p>
      </article>

      <div className="inline-flex rounded-xl border border-[rgba(228,210,198,0.45)] bg-[rgba(225,206,193,0.35)] p-1 backdrop-blur-[18px] dark:border-[rgba(213,188,173,0.22)] dark:bg-[rgba(98,80,72,0.4)]">
        {clockCities.map((entry) => (
          <button
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-200 ${
              cityId === entry.id
                ? 'bg-[rgba(247,239,233,0.68)] text-[rgba(77,58,52,0.9)] dark:bg-[rgba(134,110,98,0.52)] dark:text-[rgba(245,231,222,0.9)]'
                : 'text-[rgba(105,82,73,0.72)] dark:text-[rgba(227,207,194,0.62)]'
            }`}
            key={entry.id}
            onClick={() => setCityId(entry.id)}
            type="button"
          >
            {entry.label}
          </button>
        ))}
      </div>
    </div>
  )
}

const trackList = [
  { id: 'track-1', title: 'Dust in the Dawn', artist: 'M.W. Ensemble', length: 222 },
  { id: 'track-2', title: 'Velvet Morning', artist: 'North Archive', length: 214 },
  { id: 'track-3', title: 'Quiet Fires', artist: 'Cinder Club', length: 236 },
]

export const MusicLauncherPreview = () => {
  const [activeTrackId, setActiveTrackId] = useState(trackList[0].id)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(34)
  const activeTrack = trackList.find((track) => track.id === activeTrackId) ?? trackList[0]

  useEffect(() => {
    if (!isPlaying) {
      return
    }

    const timerId = window.setInterval(() => {
      setProgress((currentValue) => (currentValue >= 100 ? 0 : currentValue + 1))
    }, 900)

    return () => window.clearInterval(timerId)
  }, [isPlaying])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const playedSeconds = Math.floor((activeTrack.length * progress) / 100)

  return (
    <div className="grid max-w-md gap-3">
      <h3 className={titleText}>Music Launcher</h3>

      <article className={widgetCardClass}>
        <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-white/35 dark:bg-white/15" />
        <div className="grid min-h-[14.5rem] grid-rows-[auto_1fr_auto] gap-4 rounded-[1.55rem] border border-[rgba(236,220,208,0.34)] bg-[rgba(236,223,212,0.28)] p-4 backdrop-blur-[18px] dark:border-[rgba(216,191,176,0.16)] dark:bg-[rgba(117,96,86,0.26)]">
          <header className="grid grid-cols-[3.4rem_1fr_auto] items-start gap-3">
            <div className="h-14 w-14 rounded-2xl border border-[rgba(232,212,200,0.42)] bg-[linear-gradient(145deg,rgba(201,173,158,0.72),rgba(152,123,110,0.72))] shadow-[inset_0_1px_0_rgba(255,255,255,0.26)] dark:border-[rgba(223,196,181,0.22)]" />
            <div className="pt-0.5">
              <p className="text-sm font-semibold tracking-tight text-[rgba(63,49,45,0.92)] dark:text-[rgba(242,227,219,0.9)]">
                {activeTrack.title}
              </p>
              <p className="mt-0.5 text-xs text-[rgba(97,77,71,0.75)] dark:text-[rgba(231,211,199,0.66)]">{activeTrack.artist}</p>
            </div>
            <button
              className="h-7 w-7 rounded-full border border-[rgba(233,214,202,0.45)] bg-[rgba(248,239,233,0.42)] text-[11px] text-[rgba(90,70,64,0.78)] transition-colors duration-200 hover:bg-[rgba(248,239,233,0.58)] dark:border-[rgba(216,191,176,0.22)] dark:bg-[rgba(93,76,68,0.52)] dark:text-[rgba(233,214,202,0.72)]"
              type="button"
            >
              ◌
            </button>
          </header>

          <div className="grid content-center gap-2">
            <div className="h-1.5 rounded-full bg-[rgba(248,239,233,0.45)] dark:bg-[rgba(88,70,63,0.58)]">
              <div
                className="h-full rounded-full bg-[rgba(146,112,100,0.58)] transition-all duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-[rgba(99,76,70,0.72)] dark:text-[rgba(229,209,197,0.62)]">
              <span>{formatTime(playedSeconds)}</span>
              <span>{formatTime(activeTrack.length)}</span>
            </div>
          </div>

          <footer className="grid grid-cols-[auto_1fr_auto] items-center gap-2">
            <button
              className="rounded-full border border-[rgba(233,214,202,0.38)] bg-[rgba(248,239,233,0.34)] px-3 py-1.5 text-[12px] text-[rgba(85,66,60,0.78)] transition-all duration-200 hover:bg-[rgba(248,239,233,0.5)] active:shadow-[inset_0_2px_6px_rgba(70,50,43,0.22)] dark:border-[rgba(216,191,176,0.22)] dark:bg-[rgba(93,76,68,0.5)] dark:text-[rgba(233,214,202,0.68)]"
              onClick={() => {
                const currentIndex = trackList.findIndex((track) => track.id === activeTrackId)
                const previousIndex = (currentIndex - 1 + trackList.length) % trackList.length
                setActiveTrackId(trackList[previousIndex].id)
                setProgress(0)
              }}
              type="button"
            >
              ‹‹
            </button>
            <button
              className="rounded-full border border-[rgba(233,214,202,0.42)] bg-[rgba(248,239,233,0.44)] px-4 py-1.5 text-[12px] font-medium text-[rgba(83,63,57,0.86)] transition-all duration-200 hover:bg-[rgba(248,239,233,0.6)] active:shadow-[inset_0_2px_6px_rgba(70,50,43,0.24)] dark:border-[rgba(216,191,176,0.24)] dark:bg-[rgba(98,80,72,0.58)] dark:text-[rgba(236,220,212,0.82)]"
              onClick={() => setIsPlaying((value) => !value)}
              type="button"
            >
              {isPlaying ? 'Pause' : 'Play'}
            </button>
            <button
              className="rounded-full border border-[rgba(233,214,202,0.38)] bg-[rgba(248,239,233,0.34)] px-3 py-1.5 text-[12px] text-[rgba(85,66,60,0.78)] transition-all duration-200 hover:bg-[rgba(248,239,233,0.5)] active:shadow-[inset_0_2px_6px_rgba(70,50,43,0.22)] dark:border-[rgba(216,191,176,0.22)] dark:bg-[rgba(93,76,68,0.5)] dark:text-[rgba(233,214,202,0.68)]"
              onClick={() => {
                const currentIndex = trackList.findIndex((track) => track.id === activeTrackId)
                const nextIndex = (currentIndex + 1) % trackList.length
                setActiveTrackId(trackList[nextIndex].id)
                setProgress(0)
              }}
              type="button"
            >
              ››
            </button>
          </footer>
        </div>
      </article>

      <div className="grid gap-2">
        {trackList.map((track) => (
          <button
            className={`rounded-2xl border px-3 py-2 text-left transition-colors duration-200 ${
              activeTrackId === track.id
                ? 'border-[rgba(233,214,202,0.6)] bg-[rgba(245,234,226,0.58)] text-[rgba(73,55,49,0.9)] dark:border-[rgba(216,191,176,0.3)] dark:bg-[rgba(105,84,75,0.58)] dark:text-[rgba(236,220,212,0.86)]'
                : 'border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] text-[rgba(96,75,68,0.76)] dark:border-[rgba(216,191,176,0.2)] dark:bg-[rgba(95,76,68,0.42)] dark:text-[rgba(228,208,196,0.68)]'
            }`}
            key={track.id}
            onClick={() => {
              setActiveTrackId(track.id)
              setProgress(0)
            }}
            type="button"
          >
            <p className="text-sm font-semibold">{track.title}</p>
            <p className="text-xs opacity-80">{track.artist}</p>
          </button>
        ))}
      </div>
    </div>
  )
}
