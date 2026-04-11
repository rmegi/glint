import { useEffect, useMemo, useState } from 'react'
import { BlockCard } from './components/blocks/BlockCard'
import { BlockViewer } from './components/blocks/BlockViewer'
import { ThemeToggle } from './components/ui/ThemeToggle'
import type { UiBlock } from './data/blocks'
import { uiBlocks } from './data/blocks'
import { useTheme } from './hooks/useTheme'

const App = () => {
  const { theme, toggleTheme } = useTheme()
  const [activeBlock, setActiveBlock] = useState<UiBlock | null>(null)
  const [isCodeVisible, setIsCodeVisible] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeSidebarId, setActiveSidebarId] = useState('')

  const filteredBlocks = useMemo(() => {
    const normalizedQuery = searchTerm.trim().toLowerCase()

    return uiBlocks.filter((block) => {
      if (normalizedQuery.length === 0) {
        return true
      }

      return (
        block.title.toLowerCase().includes(normalizedQuery) ||
        block.description.toLowerCase().includes(normalizedQuery) ||
        block.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
      )
    })
  }, [searchTerm])

  const resolvedActiveSidebarId = useMemo(() => {
    if (filteredBlocks.some((block) => block.id === activeSidebarId)) {
      return activeSidebarId
    }

    return filteredBlocks[0]?.id ?? ''
  }, [activeSidebarId, filteredBlocks])

  useEffect(() => {
    const sectionElements = filteredBlocks
      .map((block) => document.getElementById(`block-${block.id}`))
      .filter((element): element is HTMLElement => element !== null)

    if (sectionElements.length === 0) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0]

        if (visibleEntry) {
          setActiveSidebarId(visibleEntry.target.id.replace('block-', ''))
        }
      },
      {
        rootMargin: '-20% 0px -68% 0px',
        threshold: [0.2, 0.45, 0.7],
      },
    )

    sectionElements.forEach((sectionElement) => observer.observe(sectionElement))

    return () => observer.disconnect()
  }, [filteredBlocks])

  const openBlock = (block: UiBlock) => {
    setActiveBlock(block)
    setIsCodeVisible(false)
  }

  const closeBlock = () => {
    setActiveBlock(null)
    setIsCodeVisible(false)
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[radial-gradient(60rem_35rem_at_-10%_-20%,rgba(138,196,255,0.45),transparent_72%),radial-gradient(45rem_30rem_at_110%_5%,rgba(191,145,255,0.35),transparent_68%),linear-gradient(180deg,#e5eefb_0%,#d8e3f2_100%)] text-slate-900 dark:bg-[radial-gradient(60rem_35rem_at_-10%_-20%,rgba(65,126,255,0.25),transparent_72%),radial-gradient(45rem_30rem_at_110%_5%,rgba(171,100,255,0.18),transparent_68%),linear-gradient(180deg,#0f172a_0%,#111d31_100%)] dark:text-slate-100">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(55rem_30rem_at_12%_-10%,rgba(255,255,255,0.45),transparent_74%),radial-gradient(40rem_26rem_at_88%_8%,rgba(151,191,255,0.28),transparent_72%)]" />

      <main className="relative mx-auto max-w-[1400px] px-4 py-6 sm:px-8 sm:py-8">
        <aside className="fixed left-0 top-0 z-40 hidden h-screen w-72 overflow-y-auto border-r border-white/30 bg-white/35 p-4 shadow-[0_30px_50px_-40px_rgba(15,23,42,0.5)] backdrop-blur-2xl dark:border-white/15 dark:bg-slate-900/35 lg:block">
          <div className="border-b border-white/25 pb-4 dark:border-white/10">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">Glint</p>
              <ThemeToggle onToggle={toggleTheme} theme={theme} />
            </div>
            <input
              className="mt-3 w-full rounded-xl border border-white/40 bg-white/55 px-3 py-2 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-500/80 focus:border-sky-400/70 focus:ring-2 focus:ring-sky-300/40 dark:border-white/20 dark:bg-slate-900/45 dark:text-slate-100 dark:placeholder:text-slate-400/80 dark:focus:ring-sky-700/40"
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search components..."
              value={searchTerm}
            />
          </div>

          <nav className="mt-3 grid gap-1">
            {filteredBlocks.map((block) => (
              <a
                className={`rounded-lg border px-3 py-2 text-sm font-medium transition-all ${
                  resolvedActiveSidebarId === block.id
                    ? 'border-sky-400/50 bg-sky-100/70 text-slate-900 dark:border-sky-500/45 dark:bg-sky-900/35 dark:text-slate-100'
                    : 'border-transparent text-slate-600 hover:border-white/35 hover:bg-white/50 hover:text-slate-900 dark:text-slate-300 dark:hover:border-white/15 dark:hover:bg-slate-800/45 dark:hover:text-slate-100'
                }`}
                href={`#block-${block.id}`}
                key={`nav-${block.id}`}
                onClick={() => setActiveSidebarId(block.id)}
              >
                {block.title}
              </a>
            ))}
          </nav>
        </aside>

        <div className="mx-auto max-w-3xl lg:ml-80 lg:mr-0">
          <section className="grid gap-4">
            {filteredBlocks.map((block) => (
              <section id={`block-${block.id}`} key={block.id}>
                <BlockCard block={block} onOpen={openBlock} />
              </section>
            ))}
          </section>

          {filteredBlocks.length === 0 && (
            <div className="mt-5 rounded-3xl border border-white/35 bg-white/35 p-6 text-sm text-slate-600 backdrop-blur-xl dark:border-white/15 dark:bg-slate-900/35 dark:text-slate-300">
              No blocks matched your search.
            </div>
          )}
        </div>
      </main>

      <BlockViewer
        block={activeBlock}
        isCodeVisible={isCodeVisible}
        onClose={closeBlock}
        onFlip={() => setIsCodeVisible((currentValue) => !currentValue)}
      />
    </div>
  )
}

export default App
