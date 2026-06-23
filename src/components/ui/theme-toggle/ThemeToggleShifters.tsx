import { cn } from '../../../lib/cn'
import type { Theme } from '../../../hooks/useTheme'
import { themeOptions } from '../../../hooks/useTheme'

type ThemeToggleShiftersProps = {
  theme: Theme
  onChange: (theme: Theme) => void
}

export const ThemeToggleShifters = ({ theme, onChange }: ThemeToggleShiftersProps) => (
  <div className="shifters-segmented grid w-full grid-cols-3 gap-1 p-1">
    {themeOptions.map((option) => (
      <button
        aria-pressed={theme === option.value}
        className={cn(
          'min-w-0 rounded-md px-2 py-2 text-center text-[10px] font-semibold uppercase tracking-[0.14em]',
          theme === option.value ? 'shifters-segmented-active' : 'shifters-segmented-item',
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
