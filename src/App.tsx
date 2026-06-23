import { useState } from 'react'
import { GlassLibrary } from './components/GlassLibrary'
import { ShiftersShowcase } from './components/ShiftersShowcase'
import { useTheme } from './hooks/useTheme'

const App = () => {
  const { theme, setTheme } = useTheme()
  const [view, setView] = useState<'library' | 'shifters'>('library')

  return (
    <div className="relative min-h-screen overflow-x-hidden text-foreground">
      <div className="app-backdrop fixed inset-0 -z-30" />
      <div className="app-overlay pointer-events-none fixed inset-0 -z-20" />
      {theme === 'shifters' && <div className="shifters-grid pointer-events-none fixed inset-0 -z-10" />}

      <div className="fixed right-4 top-4 z-[70] flex gap-2">
        <button
          className={view === 'library' ? 'ui-button ui-button-secondary px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em]' : 'ui-button ui-button-ghost px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em]'}
          onClick={() => setView('library')}
          type="button"
        >
          Library
        </button>
        <button
          className={view === 'shifters' ? 'ui-button ui-button-primary px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em]' : 'ui-button ui-button-secondary px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em]'}
          onClick={() => {
            setTheme('shifters')
            setView('shifters')
          }}
          type="button"
        >
          Shifters
        </button>
      </div>

      {view === 'shifters' ? <ShiftersShowcase /> : <GlassLibrary onThemeChange={setTheme} theme={theme} />}
    </div>
  )
}

export default App
