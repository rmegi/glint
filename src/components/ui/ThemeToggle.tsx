import type { Theme } from '../../hooks/useTheme'

type ThemeToggleProps = {
  theme: Theme
  onToggle: () => void
}

export const ThemeToggle = ({ theme, onToggle }: ThemeToggleProps) => (
  <button
    aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
    className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/50 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-slate-700 transition-all duration-200 hover:bg-white/65 dark:border-white/20 dark:bg-slate-900/45 dark:text-slate-100 dark:hover:bg-slate-800/55"
    onClick={onToggle}
    type="button"
  >
    <span className="h-3.5 w-3.5 rounded-full border border-white/45 bg-sky-500 shadow-inner shadow-white/40 dark:border-white/20" />
    <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
  </button>
)
