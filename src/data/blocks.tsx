import type { ComponentType } from 'react'
import {
  AccordionPreview,
  AnalyticsOverviewPreview,
  AlertDialogPreview,
  ArAssistantDashboardPreview,
  FilterChipsPreview,
  AvatarStackPreview,
  TimelinePreview,
  BreadcrumbPreview,
  DeviceCardPreview,
  CalendarStripPreview,
  CollapsiblePreview,
  CommandPalettePreview,
  WeatherWidgetPreview,
  DashboardSidebarPreview,
  DataTablePreview,
  DatePickerPreview,
  DropdownMenuPreview,
  QuickSettingsPanelPreview,
  GlassClockPreview,
  MetricRingPreview,
  CommandActionSheetPreview,
  MusicLauncherPreview,
  NewsletterSignupPreview,
  NotificationSettingsPreview,
  PaginationPreview,
  PricingPickerPreview,
  ProductConfiguratorPreview,
  QuickActionsPreview,
  FileCardPreview,
  ProfileCardPreview,
  SignInCardPreview,
  SkeletonPreview,
  SplitLoginPreview,
  TabsPreview,
  TaskPanelPreview,
  StatCardPreview,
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
    <div className="rounded-2xl border border-[rgba(238,223,211,0.45)] bg-[rgba(223,205,193,0.38)] p-4 shadow-[0_20px_36px_-30px_rgba(70,53,45,0.35)] backdrop-blur-[18px] dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(31,36,43,0.62)]">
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
      '      <form className="grid gap-3">\n        <input className="rounded-xl border border-white/40 bg-white/55 px-3 py-2" />\n        <button className="rounded-xl bg-amber-500 px-4 py-2 text-white">Subscribe</button>\n      </form>',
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
      '      <div className="grid grid-cols-4 items-end gap-2">\n        <div className="h-16 rounded-md border border-amber-300/45 bg-gradient-to-b from-amber-300 to-amber-600" />\n      </div>',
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
      '      <nav className="flex flex-wrap items-center gap-1">\n        <button className="rounded-lg border border-amber-300/50 bg-amber-100/70 px-2 py-1 text-xs">Dashboard</button>\n      </nav>',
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
  {
    id: 'command-action-sheet',
    title: 'Command Action Sheet',
    description: 'Searchable action launcher with grouped commands and keyboard hints.',
    category: 'Application',
    tags: ['command', 'search', 'actions'],
    Preview: CommandActionSheetPreview,
    code: snippet(
      'CommandActionSheet',
      '      <div className="grid gap-2">\n        <input className="rounded-xl border border-white/40 bg-white/55 px-3 py-2" placeholder="Search command..." />\n        <button className="grid grid-cols-[auto_1fr_auto] items-center rounded-2xl border border-white/35 bg-white/50 px-3 py-2 text-left">\n          <span className="rounded-lg border border-white/40 bg-white/60 px-1.5 py-0.5 text-[10px] uppercase">Actions</span>\n          <span>Deploy latest branch</span>\n          <span className="text-[11px]">⌘D</span>\n        </button>\n      </div>',
    ),
  },
  {
    id: 'filter-chips',
    title: 'Filter Chips',
    description: 'Glass tag filter row with multiselect behavior and clear action.',
    category: 'Application',
    tags: ['chips', 'filters', 'tags'],
    Preview: FilterChipsPreview,
    code: snippet(
      'FilterChips',
      '      <div className="flex flex-wrap gap-2">\n        <button className="rounded-xl border border-amber-300/50 bg-amber-100/70 px-3 py-1.5 text-xs font-semibold">Glass</button>\n        <button className="rounded-xl border border-white/35 bg-white/50 px-3 py-1.5 text-xs font-semibold">Widget</button>\n      </div>',
    ),
  },
  {
    id: 'stat-card',
    title: 'Stat Card',
    description: 'Compact metric card with calm spark bars and period switch.',
    category: 'Application',
    tags: ['stats', 'chart', 'metrics'],
    Preview: StatCardPreview,
    code: snippet(
      'StatCard',
      '      <article className="rounded-2xl border border-white/35 bg-white/45 p-3 backdrop-blur-xl">\n        <p className="text-xs text-slate-500">Revenue total</p>\n        <p className="mt-1 text-3xl font-semibold">$258K</p>\n        <div className="mt-3 grid grid-cols-5 items-end gap-1.5">\n          <div className="h-14 rounded-md border border-amber-300/45 bg-gradient-to-b from-amber-300 to-amber-600" />\n        </div>\n      </article>',
    ),
  },
  {
    id: 'weather-widget',
    title: 'Weather Widget',
    description: 'Muted weather card with city switch and compact forecast cells.',
    category: 'Application',
    tags: ['weather', 'widget', 'forecast'],
    Preview: WeatherWidgetPreview,
    code: snippet(
      'WeatherWidget',
      '      <article className="rounded-[1.75rem] border border-[rgba(238,223,211,0.45)] bg-[rgba(173,149,132,0.28)] p-4 backdrop-blur-[20px]">\n        <p className="text-xs text-[rgba(99,76,70,0.72)]">Winterfell</p>\n        <p className="mt-1 text-4xl font-medium text-[rgba(73,55,49,0.9)]">47°</p>\n        <div className="mt-4 grid grid-cols-3 gap-2">\n          <div className="rounded-2xl border border-white/35 bg-white/45 p-2">+1d 44°</div>\n        </div>\n      </article>',
    ),
  },
  {
    id: 'profile-card',
    title: 'Profile Card',
    description: 'Profile summary card with status chips and compact action row.',
    category: 'Application',
    tags: ['profile', 'actions', 'status'],
    Preview: ProfileCardPreview,
    code: snippet(
      'ProfileCard',
      '      <article className="rounded-[1.75rem] border border-[rgba(238,223,211,0.45)] bg-[rgba(173,149,132,0.28)] p-4 backdrop-blur-[20px]">\n        <div className="flex items-center gap-3">\n          <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/40 bg-white/60 text-sm font-semibold">SS</span>\n          <div>\n            <p className="text-sm font-semibold">Sansa Stark</p>\n            <p className="text-xs text-slate-500">Head of Product</p>\n          </div>\n        </div>\n      </article>',
    ),
  },
  {
    id: 'timeline',
    title: 'Timeline',
    description: 'Vertical activity timeline with soft connector and active event.',
    category: 'Application',
    tags: ['timeline', 'activity', 'history'],
    Preview: TimelinePreview,
    code: snippet(
      'Timeline',
      '      <div className="relative grid gap-2 pl-4">\n        <span className="absolute bottom-3 left-[0.42rem] top-3 w-px bg-amber-300/40" />\n        <button className="relative rounded-2xl border border-white/35 bg-white/50 px-3 py-2 text-left">\n          <span className="absolute -left-[1.08rem] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border border-amber-300/70 bg-amber-200/90" />\n          <p className="text-sm font-semibold">Design sync</p>\n        </button>\n      </div>',
    ),
  },
  {
    id: 'device-card',
    title: 'Device Card',
    description: 'Connected device rows with battery info and tactile toggles.',
    category: 'Application',
    tags: ['device', 'toggle', 'battery'],
    Preview: DeviceCardPreview,
    code: snippet(
      'DeviceCard',
      '      <article className="grid grid-cols-[1fr_auto] items-center gap-2 rounded-2xl border border-white/35 bg-white/45 p-3">\n        <div>\n          <p className="text-sm font-semibold">John Snow iPhone</p>\n          <p className="text-xs text-slate-500">Battery 82%</p>\n        </div>\n        <button className="h-6 w-11 rounded-full border border-amber-300/50 bg-amber-200/60 p-0.5">\n          <span className="block h-4 w-4 translate-x-5 rounded-full bg-white" />\n        </button>\n      </article>',
    ),
  },
  {
    id: 'file-card',
    title: 'File Card',
    description: 'File list card with selected state and compact actions.',
    category: 'Application',
    tags: ['file', 'list', 'attachments'],
    Preview: FileCardPreview,
    code: snippet(
      'FileCard',
      '      <div className="grid gap-2">\n        <button className="grid grid-cols-[1fr_auto] items-center rounded-2xl border border-amber-300/50 bg-amber-100/70 px-3 py-2 text-left">\n          <div>\n            <p className="text-sm font-semibold">JohnSnow-Pitch.pdf</p>\n            <p className="text-xs text-slate-500">2.4 MB</p>\n          </div>\n          <span className="text-[11px]">⋯</span>\n        </button>\n      </div>',
    ),
  },
  {
    id: 'metric-ring',
    title: 'Metric Ring',
    description: 'Circular progress ring with soft center label and goal switch.',
    category: 'Application',
    tags: ['ring', 'progress', 'metrics'],
    Preview: MetricRingPreview,
    code: snippet(
      'MetricRing',
      '      <article className="grid place-items-center gap-4 rounded-[1.75rem] border border-[rgba(238,223,211,0.45)] bg-[rgba(173,149,132,0.28)] p-4 backdrop-blur-[20px]">\n        <div className="grid h-36 w-36 place-items-center rounded-full border border-white/40 bg-[conic-gradient(rgba(171,130,113,0.72)_0deg,rgba(171,130,113,0.72)_260deg,rgba(247,238,232,0.35)_260deg,rgba(247,238,232,0.35)_360deg)] p-3">\n          <div className="grid h-full w-full place-items-center rounded-full bg-white/60">\n            <p className="text-2xl font-semibold">72%</p>\n          </div>\n        </div>\n      </article>',
    ),
  },
  {
    id: 'quick-settings-panel',
    title: 'Quick Settings Panel',
    description: 'Quick settings panel with tile toggles and brightness slider.',
    category: 'Application',
    tags: ['settings', 'tiles', 'controls'],
    Preview: QuickSettingsPanelPreview,
    code: snippet(
      'QuickSettingsPanel',
      '      <article className="rounded-[1.75rem] border border-[rgba(238,223,211,0.45)] bg-[rgba(173,149,132,0.28)] p-4 backdrop-blur-[20px]">\n        <div className="grid grid-cols-2 gap-2">\n          <button className="rounded-2xl border border-amber-300/50 bg-amber-100/70 px-3 py-3 text-left text-sm font-semibold">Wi-Fi</button>\n          <button className="rounded-2xl border border-white/35 bg-white/50 px-3 py-3 text-left text-sm font-semibold">Focus</button>\n        </div>\n      </article>',
    ),
  },
]
