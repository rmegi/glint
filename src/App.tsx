import { useEffect, useMemo, useRef, useState } from 'react'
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
  const scrollContainerRef = useRef<HTMLDivElement | null>(null)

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
    const scrollRoot = scrollContainerRef.current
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
        root: scrollRoot,
        rootMargin: '-16% 0px -16% 0px',
        threshold: [0.25, 0.5, 0.75],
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

  const scrollToBlock = (blockId: string) => {
    const blockSection = document.getElementById(`block-${blockId}`)
    if (!blockSection) {
      return
    }

    setActiveSidebarId(blockId)
    blockSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[radial-gradient(60rem_35rem_at_-10%_-20%,rgba(229,206,188,0.45),transparent_72%),radial-gradient(45rem_30rem_at_110%_5%,rgba(213,173,165,0.32),transparent_68%),linear-gradient(180deg,#f3ece6_0%,#e8ddd3_100%)] text-slate-900 dark:bg-[radial-gradient(60rem_35rem_at_-10%_-20%,rgba(92,118,145,0.28),transparent_72%),radial-gradient(45rem_30rem_at_110%_5%,rgba(66,84,104,0.24),transparent_68%),linear-gradient(180deg,#0f141a_0%,#171e27_100%)] dark:text-slate-100">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(55rem_30rem_at_12%_-10%,rgba(255,248,242,0.46),transparent_74%),radial-gradient(40rem_26rem_at_88%_8%,rgba(214,182,164,0.26),transparent_72%)] dark:bg-[radial-gradient(55rem_30rem_at_12%_-10%,rgba(245,249,255,0.3),transparent_74%),radial-gradient(40rem_26rem_at_88%_8%,rgba(122,152,183,0.2),transparent_72%)]" />

      <main className="relative mx-auto h-screen max-w-[1400px] overflow-hidden px-4 py-6 sm:px-8 sm:py-8">
        <aside className="fixed left-0 top-0 z-40 hidden h-screen w-72 grid-rows-[auto_1fr] overflow-hidden border-r border-[rgba(238,223,211,0.46)] bg-[rgba(223,205,193,0.36)] p-4 shadow-[0_30px_50px_-40px_rgba(72,52,45,0.45)] backdrop-blur-2xl dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(31,36,43,0.62)] lg:grid">
          <div className="border-b border-white/25 pb-4 dark:border-white/10">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">Glint</p>
              <ThemeToggle onToggle={toggleTheme} theme={theme} />
            </div>
            <input
              className="mt-3 w-full rounded-xl border border-[rgba(233,214,202,0.45)] bg-[rgba(247,238,232,0.46)] px-3 py-2 text-sm text-[rgba(71,54,48,0.88)] outline-none transition-all duration-200 placeholder:text-[rgba(109,88,80,0.65)] focus:border-[rgba(218,183,164,0.72)] focus:ring-2 focus:ring-[rgba(218,183,164,0.28)] dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(36,42,50,0.62)] dark:text-[rgba(233,239,246,0.9)] dark:placeholder:text-[rgba(173,185,199,0.62)] dark:focus:ring-[rgba(124,152,181,0.32)]"
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search components..."
              value={searchTerm}
            />
          </div>

          <div className="overflow-y-auto pt-3">
            <nav className="grid gap-1">
              {filteredBlocks.map((block) => (
                <a
                  className={`rounded-lg border px-3 py-2 text-sm font-medium transition-all ${
                    resolvedActiveSidebarId === block.id
                      ? 'border-[rgba(233,214,202,0.6)] bg-[rgba(245,234,226,0.58)] text-[rgba(73,55,49,0.9)] dark:border-[rgba(186,197,211,0.34)] dark:bg-[rgba(48,55,65,0.72)] dark:text-[rgba(233,238,244,0.9)]'
                      : 'border-transparent text-[rgba(96,75,68,0.76)] hover:border-[rgba(233,214,202,0.38)] hover:bg-[rgba(245,234,226,0.38)] hover:text-[rgba(73,55,49,0.9)] dark:text-[rgba(197,208,220,0.74)] dark:hover:border-[rgba(173,184,197,0.24)] dark:hover:bg-[rgba(42,49,58,0.66)] dark:hover:text-[rgba(233,238,244,0.9)]'
                  }`}
                  href={`#block-${block.id}`}
                  key={`nav-${block.id}`}
                  onClick={(event) => {
                    event.preventDefault()
                    scrollToBlock(block.id)
                  }}
                >
                  {block.title}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <div className="no-scrollbar mx-auto h-full max-w-5xl snap-y snap-mandatory overflow-y-auto scroll-smooth lg:ml-80 lg:mr-0" ref={scrollContainerRef}>
          <section className="grid gap-0">
            {filteredBlocks.map((block) => (
              <section className="flex min-h-[calc(100vh-5rem)] snap-start items-center scroll-mt-6 py-4" id={`block-${block.id}`} key={block.id}>
                <BlockCard block={block} className="mx-auto w-full max-w-[58rem]" onOpen={openBlock} />
              </section>
            ))}
          </section>

          {filteredBlocks.length === 0 && (
            <div className="mt-5 rounded-3xl border border-[rgba(238,223,211,0.46)] bg-[rgba(223,205,193,0.36)] p-6 text-sm text-[rgba(96,75,68,0.76)] backdrop-blur-xl dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(31,36,43,0.62)] dark:text-[rgba(197,208,220,0.74)]">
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
