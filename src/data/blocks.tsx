import type { ComponentType } from 'react'
import {
  AccordionPreview,
  AnalyticsOverviewPreview,
  AlertDialogPreview,
  ArAssistantDashboardPreview,
  AvatarStackPreview,
  BreadcrumbPreview,
  CalendarStripPreview,
  CollapsiblePreview,
  CommandPalettePreview,
  DashboardSidebarPreview,
  DataTablePreview,
  DatePickerPreview,
  DropdownMenuPreview,
  GlassClockPreview,
  MusicLauncherPreview,
  NewsletterSignupPreview,
  NotificationSettingsPreview,
  PaginationPreview,
  PricingPickerPreview,
  ProductConfiguratorPreview,
  QuickActionsPreview,
  SignInCardPreview,
  SkeletonPreview,
  SplitLoginPreview,
  TabsPreview,
  TaskPanelPreview,
} from '../components/blocks/previews'

export type UiBlockCategory = 'Application' | 'Commerce' | 'Forms' | 'Marketing'

export type UiBlock = {
  id: string
  title: string
  description: string
  category: UiBlockCategory
  tags: string[]
  Preview: ComponentType
  code: string
}

const snippet = (name: string, body: string) => `const ${name} = () => {
  return (
    <div className="rounded-2xl border border-white/35 bg-white/45 p-4 backdrop-blur-xl dark:border-white/15 dark:bg-slate-900/45">
${body}
    </div>
  )
}`

export const uiBlocks: UiBlock[] = [
  {
    id: 'newsletter-signup',
    title: 'Newsletter Signup',
    description: 'Email capture block with inline success state.',
    category: 'Marketing',
    tags: ['email', 'cta', 'form'],
    Preview: NewsletterSignupPreview,
    code: snippet(
      'NewsletterSignup',
      '      <form className="grid gap-3">\n        <input className="rounded-xl border border-white/40 bg-white/55 px-3 py-2" />\n        <button className="rounded-xl bg-sky-500 px-4 py-2 text-white">Subscribe</button>\n      </form>',
    ),
  },
  {
    id: 'pricing-picker',
    title: 'Pricing Picker',
    description: 'Billing cycle + plan selector with dynamic pricing.',
    category: 'Commerce',
    tags: ['pricing', 'plans', 'billing'],
    Preview: PricingPickerPreview,
    code: snippet(
      'PricingPicker',
      '      <div className="grid gap-3">\n        <div className="inline-flex rounded-xl border border-white/35 bg-white/50 p-1">...</div>\n        <p className="text-3xl font-semibold">$49</p>\n      </div>',
    ),
  },
  {
    id: 'task-panel',
    title: 'Task Panel',
    description: 'Checklist block with progress count.',
    category: 'Application',
    tags: ['tasks', 'todo', 'productivity'],
    Preview: TaskPanelPreview,
    code: snippet(
      'TaskPanel',
      '      <ul className="grid gap-2">\n        <li className="rounded-xl border border-white/35 bg-white/50 p-3">Define spacing scale</li>\n      </ul>',
    ),
  },
  {
    id: 'sign-in-card',
    title: 'Sign In Card',
    description: 'Authentication card with password visibility toggle.',
    category: 'Forms',
    tags: ['auth', 'login', 'security'],
    Preview: SignInCardPreview,
    code: snippet(
      'SignInCard',
      '      <form className="grid gap-3">\n        <input className="rounded-xl border border-white/40 bg-white/55 px-3 py-2" type="email" />\n        <input className="rounded-xl border border-white/40 bg-white/55 px-3 py-2" type="password" />\n      </form>',
    ),
  },
  {
    id: 'notification-settings',
    title: 'Notification Settings',
    description: 'Toggle list for account communication preferences.',
    category: 'Application',
    tags: ['settings', 'toggles', 'preferences'],
    Preview: NotificationSettingsPreview,
    code: snippet(
      'NotificationSettings',
      '      <div className="space-y-2">\n        <div className="flex items-center justify-between rounded-xl border border-white/35 bg-white/50 p-3">Marketing updates</div>\n      </div>',
    ),
  },
  {
    id: 'product-configurator',
    title: 'Product Configurator',
    description: 'Finish and storage chip selectors.',
    category: 'Commerce',
    tags: ['product', 'selector', 'chips'],
    Preview: ProductConfiguratorPreview,
    code: snippet(
      'ProductConfigurator',
      '      <div className="flex flex-wrap gap-2">\n        <button className="rounded-xl border border-white/35 bg-white/50 px-3 py-1.5 text-xs">Silver</button>\n      </div>',
    ),
  },
  {
    id: 'analytics-overview',
    title: 'Analytics Overview',
    description: 'Compact trend bars with period switcher.',
    category: 'Application',
    tags: ['analytics', 'charts', 'metrics'],
    Preview: AnalyticsOverviewPreview,
    code: snippet(
      'AnalyticsOverview',
      '      <div className="grid grid-cols-4 items-end gap-2">\n        <div className="h-16 rounded-md border border-sky-400/45 bg-gradient-to-b from-sky-300 to-sky-600" />\n      </div>',
    ),
  },
  {
    id: 'calendar-strip',
    title: 'Calendar Strip',
    description: 'Interactive weekly selector for scheduling UI.',
    category: 'Application',
    tags: ['calendar', 'schedule', 'date'],
    Preview: CalendarStripPreview,
    code: snippet(
      'CalendarStrip',
      '      <div className="grid grid-cols-5 gap-2">\n        <button className="rounded-xl border border-white/35 bg-white/50 px-1 py-2 text-xs">Mon</button>\n      </div>',
    ),
  },
  {
    id: 'quick-actions',
    title: 'Quick Actions',
    description: 'Utility action tray for dashboard controls.',
    category: 'Application',
    tags: ['actions', 'toolbar', 'dashboard'],
    Preview: QuickActionsPreview,
    code: snippet(
      'QuickActions',
      '      <div className="grid grid-cols-2 gap-2">\n        <button className="rounded-xl border border-white/35 bg-white/50 px-3 py-2">Sync</button>\n      </div>',
    ),
  },
  {
    id: 'dashboard-sidebar',
    title: 'Dashboard Sidebar',
    description: 'Collapsible sidebar layout with active section state.',
    category: 'Application',
    tags: ['dashboard', 'sidebar', 'layout'],
    Preview: DashboardSidebarPreview,
    code: snippet(
      'DashboardSidebar',
      '      <div className="grid grid-cols-[auto_1fr] overflow-hidden rounded-2xl border border-white/35">\n        <aside className="w-32 border-r border-white/25 p-2">...</aside>\n      </div>',
    ),
  },
  {
    id: 'command-palette',
    title: 'Command Palette',
    description: 'Searchable command list inspired by quick action dialogs.',
    category: 'Application',
    tags: ['command', 'search', 'dialog'],
    Preview: CommandPalettePreview,
    code: snippet(
      'CommandPalette',
      '      <div className="grid gap-2">\n        <input className="rounded-xl border border-white/40 bg-white/55 px-3 py-2" />\n        <button className="rounded-xl border border-white/35 bg-white/50 px-3 py-2 text-left">Dashboard</button>\n      </div>',
    ),
  },
  {
    id: 'data-table',
    title: 'Data Table',
    description: 'Compact table with client-side sorting controls.',
    category: 'Application',
    tags: ['table', 'data', 'sorting'],
    Preview: DataTablePreview,
    code: snippet(
      'DataTable',
      '      <div className="overflow-hidden rounded-2xl border border-white/35">\n        <table className="w-full text-left text-xs">...</table>\n      </div>',
    ),
  },
  {
    id: 'split-login',
    title: 'Split Login',
    description: 'Two-column authentication layout with remember toggle.',
    category: 'Forms',
    tags: ['auth', 'layout', 'login'],
    Preview: SplitLoginPreview,
    code: snippet(
      'SplitLogin',
      '      <div className="grid overflow-hidden rounded-2xl border border-white/35 sm:grid-cols-2">\n        <section className="p-4">Brand panel</section>\n        <form className="grid gap-3 p-4">...</form>\n      </div>',
    ),
  },
  {
    id: 'accordion',
    title: 'Accordion',
    description: 'Expandable FAQ sections for compact information density.',
    category: 'Application',
    tags: ['accordion', 'faq', 'collapsible'],
    Preview: AccordionPreview,
    code: snippet(
      'Accordion',
      '      <section className="rounded-xl border border-white/35 bg-white/50 p-3">\n        <button className="flex w-full items-center justify-between">Shipping policy</button>\n      </section>',
    ),
  },
  {
    id: 'tabs',
    title: 'Tabs',
    description: 'Segmented tabs pattern for switching related content.',
    category: 'Application',
    tags: ['tabs', 'switcher', 'panels'],
    Preview: TabsPreview,
    code: snippet(
      'Tabs',
      '      <div className="inline-flex rounded-xl border border-white/35 bg-white/50 p-1">\n        <button className="rounded-lg bg-white/80 px-3 py-1.5 text-xs">Overview</button>\n      </div>',
    ),
  },
  {
    id: 'alert-dialog',
    title: 'Alert Dialog',
    description: 'Confirmation flow for destructive actions.',
    category: 'Forms',
    tags: ['dialog', 'confirm', 'destructive'],
    Preview: AlertDialogPreview,
    code: snippet(
      'AlertDialog',
      '      <div className="rounded-xl border border-white/35 bg-white/50 p-3">\n        <p className="text-sm">Archive this project?</p>\n      </div>',
    ),
  },
  {
    id: 'dropdown-menu',
    title: 'Dropdown Menu',
    description: 'Compact action list triggered from a single control.',
    category: 'Application',
    tags: ['menu', 'actions', 'context'],
    Preview: DropdownMenuPreview,
    code: snippet(
      'DropdownMenu',
      '      <div className="rounded-xl border border-white/35 bg-white/70 p-2 shadow-xl backdrop-blur-xl">\n        <button className="rounded-lg px-3 py-1.5 text-left text-sm">Edit</button>\n      </div>',
    ),
  },
  {
    id: 'breadcrumb',
    title: 'Breadcrumb',
    description: 'Path navigation for nested page structures.',
    category: 'Application',
    tags: ['navigation', 'breadcrumbs', 'path'],
    Preview: BreadcrumbPreview,
    code: snippet(
      'Breadcrumb',
      '      <nav className="flex flex-wrap items-center gap-1">\n        <button className="rounded-lg border border-sky-400/50 bg-sky-100/70 px-2 py-1 text-xs">Dashboard</button>\n      </nav>',
    ),
  },
  {
    id: 'pagination',
    title: 'Pagination',
    description: 'Page navigation controls for data-heavy views.',
    category: 'Application',
    tags: ['pagination', 'table', 'navigation'],
    Preview: PaginationPreview,
    code: snippet(
      'Pagination',
      '      <div className="flex flex-wrap gap-2">\n        <button className="rounded-lg border border-white/35 bg-white/50 px-2.5 py-1 text-xs">Prev</button>\n      </div>',
    ),
  },
  {
    id: 'collapsible',
    title: 'Collapsible',
    description: 'Hide and reveal supporting content inline.',
    category: 'Application',
    tags: ['collapsible', 'details', 'notes'],
    Preview: CollapsiblePreview,
    code: snippet(
      'Collapsible',
      '      <section className="rounded-xl border border-white/35 bg-white/50 p-3">\n        <button className="flex w-full items-center justify-between text-sm font-semibold">Deployment notes</button>\n      </section>',
    ),
  },
  {
    id: 'avatar-stack',
    title: 'Avatar Stack',
    description: 'Team member selector using stacked identity chips.',
    category: 'Application',
    tags: ['avatar', 'team', 'people'],
    Preview: AvatarStackPreview,
    code: snippet(
      'AvatarStack',
      '      <div className="flex gap-2">\n        <button className="h-9 w-9 rounded-full border border-white/35 bg-white/50 text-xs font-bold">AL</button>\n      </div>',
    ),
  },
  {
    id: 'date-picker',
    title: 'Date Picker',
    description: 'Interactive date selection grid.',
    category: 'Forms',
    tags: ['date', 'calendar', 'picker'],
    Preview: DatePickerPreview,
    code: snippet(
      'DatePicker',
      '      <div className="grid grid-cols-7 gap-1">\n        <button className="rounded-md border border-white/35 bg-white/50 py-1 text-xs">14</button>\n      </div>',
    ),
  },
  {
    id: 'skeleton',
    title: 'Skeleton',
    description: 'Loading placeholder state for deferred content.',
    category: 'Application',
    tags: ['loading', 'skeleton', 'placeholder'],
    Preview: SkeletonPreview,
    code: snippet(
      'Skeleton',
      '      <div className="grid gap-2">\n        <div className="h-9 w-9 animate-pulse rounded-full bg-white/70" />\n        <div className="h-2 animate-pulse rounded-full bg-white/70" />\n      </div>',
    ),
  },
  {
    id: 'ar-assistant-dashboard',
    title: 'AR Assistant Dashboard',
    description: 'Glass dashboard inspired by the AR/AI concept shot with timeline and feed.',
    category: 'Application',
    tags: ['dashboard', 'glass', 'timeline'],
    Preview: ArAssistantDashboardPreview,
    code: snippet(
      'ArAssistantDashboard',
      '      <div className="grid gap-3 rounded-3xl border border-white/35 bg-white/40 p-3 backdrop-blur-2xl lg:grid-cols-[1.05fr_0.95fr]">\n        <div className="rounded-2xl border border-white/35 bg-white/45 p-3">Timeline + agenda</div>\n      </div>',
    ),
  },
  {
    id: 'glass-clock',
    title: 'Glass Clock',
    description: 'Warm translucent analog clock card with subtle markers and elegant hands.',
    category: 'Application',
    tags: ['clock', 'glass', 'widget'],
    Preview: GlassClockPreview,
    code: snippet(
      'GlassClock',
      '      <article className="rounded-[1.75rem] border border-[rgba(238,223,211,0.45)] bg-[rgba(173,149,132,0.28)] p-4 backdrop-blur-[20px]">\n        <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[rgba(105,82,73,0.78)]">San Francisco</p>\n        <div className="mt-4 grid place-items-center">\n          <div className="grid h-52 w-52 place-items-center rounded-[1.6rem] bg-[rgba(236,223,212,0.28)] backdrop-blur-[16px]">\n            <div className="relative h-40 w-40 rounded-full bg-[rgba(248,239,231,0.36)]">\n              <span className="absolute left-1/2 top-1/2 h-11 w-px -translate-x-1/2 -translate-y-full rounded-full bg-[rgba(76,58,52,0.8)]" />\n              <span className="absolute left-1/2 top-1/2 h-[3.8rem] w-px -translate-x-1/2 -translate-y-full rounded-full bg-[rgba(89,68,61,0.7)]" />\n              <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[rgba(104,75,68,0.72)]" />\n            </div>\n          </div>\n        </div>\n      </article>',
    ),
  },
  {
    id: 'music-launcher',
    title: 'Music Launcher',
    description: 'Compact warm glass music widget with embedded controls and soft progress.',
    category: 'Application',
    tags: ['music', 'player', 'launcher'],
    Preview: MusicLauncherPreview,
    code: snippet(
      'MusicLauncher',
      '      <article className="rounded-[1.75rem] border border-[rgba(238,223,211,0.45)] bg-[rgba(173,149,132,0.28)] p-4 backdrop-blur-[20px]">\n        <header className="grid grid-cols-[3.4rem_1fr_auto] items-start gap-3">\n          <div className="h-14 w-14 rounded-2xl border border-[rgba(232,212,200,0.42)] bg-[linear-gradient(145deg,rgba(201,173,158,0.72),rgba(152,123,110,0.72))]" />\n          <div>\n            <p className="text-sm font-semibold text-[rgba(63,49,45,0.92)]">Dust in the Dawn</p>\n            <p className="text-xs text-[rgba(97,77,71,0.75)]">M.W. Ensemble</p>\n          </div>\n          <button className="h-7 w-7 rounded-full border border-[rgba(233,214,202,0.45)] bg-[rgba(248,239,233,0.42)] text-[11px] text-[rgba(90,70,64,0.78)]">◌</button>\n        </header>\n        <footer className="mt-4 grid grid-cols-[auto_1fr_auto] items-center gap-2">\n          <button className="rounded-full border border-[rgba(233,214,202,0.38)] bg-[rgba(248,239,233,0.34)] px-3 py-1.5 text-[12px]">‹‹</button>\n          <button className="rounded-full border border-[rgba(233,214,202,0.42)] bg-[rgba(248,239,233,0.44)] px-4 py-1.5 text-[12px] font-medium">Play</button>\n          <button className="rounded-full border border-[rgba(233,214,202,0.38)] bg-[rgba(248,239,233,0.34)] px-3 py-1.5 text-[12px]">››</button>\n        </footer>\n      </article>',
    ),
  },
]
