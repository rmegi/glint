import type { Theme } from '../../hooks/useTheme'

type ThemeToggleProps = {
  theme: Theme
  onToggle: () => void
}

export const ThemeToggle = ({ theme, onToggle }: ThemeToggleProps) => (
  <button
    aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
    className="inline-flex items-center gap-2 rounded-full border border-[rgba(233,214,202,0.45)] bg-[rgba(247,238,232,0.46)] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[rgba(84,64,58,0.84)] transition-all duration-200 hover:bg-[rgba(248,240,234,0.62)] dark:border-[rgba(176,187,201,0.26)] dark:bg-[rgba(37,43,51,0.64)] dark:text-[rgba(229,236,244,0.88)] dark:hover:bg-[rgba(56,64,75,0.74)]"
    onClick={onToggle}
    type="button"
  >
    <span className="h-3.5 w-3.5 rounded-full border border-[rgba(233,214,202,0.5)] bg-[linear-gradient(145deg,rgba(210,178,162,0.9),rgba(149,116,101,0.88))] shadow-inner shadow-[rgba(255,245,238,0.45)] dark:border-[rgba(179,190,204,0.28)]" />
    <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
  </button>
)
