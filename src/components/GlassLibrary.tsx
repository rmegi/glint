import { useEffect, useMemo, useRef, useState } from 'react'
import { BlockCard } from './blocks/BlockCard'
import { BlockViewer } from './blocks/BlockViewer'
import { ThemeToggle } from './ui/ThemeToggle'
import { cn } from '../lib/cn'
import type { UiBlock } from '../data/blocks'
import { uiBlocks } from '../data/blocks'
import type { Theme } from '../hooks/useTheme'

type GlassLibraryProps = {
  theme: Theme
  onThemeChange: (theme: Theme) => void
}

export const GlassLibrary = ({ theme, onThemeChange }: GlassLibraryProps) => {
  const isShifters = theme === 'shifters'
  const titleLabel = 'Glint'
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
    <>
      <main className="relative mx-auto h-screen max-w-[1400px] overflow-hidden px-4 py-6 sm:px-8 sm:py-8">
        <aside className="ui-panel fixed bottom-6 left-4 top-6 z-40 hidden w-72 grid-rows-[auto_1fr] overflow-hidden p-4 lg:grid xl:bottom-8 xl:left-8 xl:top-8">
          <div className="border-b border-divider pb-4">
            <div className="grid gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="theme-display text-lg font-semibold tracking-[0.02em] text-foreground">{titleLabel}</p>
                  {isShifters && (
                    <span className="ui-label rounded-full border border-divider bg-surface px-2 py-1 text-[9px] text-foreground">
                      Shifters
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">Component gallery</p>
              </div>
              <ThemeToggle onChange={onThemeChange} theme={theme} />
            </div>
            <input
              className="ui-input mt-4 px-3 py-2 text-sm outline-none"
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search components..."
              value={searchTerm}
            />
          </div>

          <div className="overflow-y-auto pt-3">
            <nav className="grid gap-1">
              {filteredBlocks.map((block) => (
                <a
                  className={cn(
                    'ui-nav-item px-3 py-2 text-sm font-medium',
                    resolvedActiveSidebarId === block.id && 'ui-nav-item-active',
                  )}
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
            <div className="ui-panel mt-5 p-6 text-sm text-muted-foreground">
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
    </>
  )
}
