import { cn } from '../../../lib/cn'
import type { Theme } from '../../../hooks/useTheme'
import { themeOptions } from '../../../hooks/useTheme'

type ThemeToggleProps = {
  theme: Theme
  onChange: (theme: Theme) => void
}

export const ThemeToggle = ({ theme, onChange }: ThemeToggleProps) => (
  <div className="ui-pill grid w-full grid-cols-3 gap-1 p-1">
    {themeOptions.map((option) => (
      <button
        aria-pressed={theme === option.value}
        className={cn(
          'ui-button min-w-0 rounded-full px-2 py-2 text-center text-[10px] leading-[1.05] font-bold uppercase tracking-[0.12em]',
          theme === option.value ? 'ui-button-primary' : 'ui-button-ghost',
        )}
        key={option.value}
        onClick={() => onChange(option.value)}
        type="button"
      >
        {option.label}
      </button>
    ))}
  </div>
)
