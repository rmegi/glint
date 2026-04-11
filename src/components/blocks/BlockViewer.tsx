import { useEffect, useState } from 'react'
import type { UiBlock } from '../../data/blocks'
import { Button } from '../ui/Button'

type BlockViewerProps = {
  block: UiBlock | null
  isCodeVisible: boolean
  onClose: () => void
  onFlip: () => void
}

export const BlockViewer = ({ block, isCodeVisible, onClose, onFlip }: BlockViewerProps) => {
  const [copiedBlockId, setCopiedBlockId] = useState<string | null>(null)

  useEffect(() => {
    if (!block) {
      return
    }

    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', onEscape)
    return () => window.removeEventListener('keydown', onEscape)
  }, [block, onClose])

  useEffect(() => {
    if (!block) {
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [block])

  const onCopyCode = async () => {
    if (!block) {
      return
    }

    try {
      await navigator.clipboard.writeText(block.code)
      setCopiedBlockId(block.id)
      setTimeout(() => {
        setCopiedBlockId((currentValue) => (currentValue === block.id ? null : currentValue))
      }, 1200)
    } catch {
      setCopiedBlockId(null)
    }
  }

  if (!block) {
    return null
  }

  return (
    <div className="fixed inset-0 z-[90] grid place-items-center bg-slate-900/45 p-4 backdrop-blur-md" onClick={onClose} role="presentation">
      <div
        className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-white/30 bg-white/35 p-4 shadow-2xl backdrop-blur-2xl dark:border-white/15 dark:bg-slate-900/40"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-transparent dark:from-white/10" />
        <header className="relative flex flex-col gap-4 border-b border-white/25 pb-4 dark:border-white/10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="inline-flex rounded-full border border-white/40 bg-white/55 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-slate-600 dark:border-white/20 dark:bg-slate-900/45 dark:text-slate-300">
              {block.category}
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">{block.title}</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{block.description}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {isCodeVisible && (
              <Button onClick={onCopyCode} variant="secondary">
                {copiedBlockId === block.id ? 'Copied' : 'Copy code'}
              </Button>
            )}
            <Button onClick={onFlip} variant="secondary">
              {isCodeVisible ? 'Show preview' : 'Flip to code'}
            </Button>
            <Button onClick={onClose} variant="ghost">
              Close
            </Button>
          </div>
        </header>

        <section className="relative mt-4 max-h-[70vh] overflow-auto rounded-2xl border border-white/30 bg-white/45 p-4 dark:border-white/15 dark:bg-slate-900/45">
          {isCodeVisible ? (
            <pre className="overflow-auto">
              <code className="whitespace-pre-wrap font-mono text-[13px] leading-6 text-slate-800 dark:text-slate-100">{block.code}</code>
            </pre>
          ) : (
            <block.Preview />
          )}
        </section>
      </div>
    </div>
  )
}
