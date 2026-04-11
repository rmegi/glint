import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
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

  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-[rgba(38,28,25,0.45)] p-4 backdrop-blur-md" onClick={onClose} role="presentation">
      <div
        className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-[rgba(238,223,211,0.46)] bg-[rgba(223,205,193,0.36)] p-4 shadow-[0_36px_60px_-38px_rgba(58,43,37,0.58)] backdrop-blur-2xl dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(31,36,43,0.62)]"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-transparent dark:from-white/10" />
        <header className="relative flex flex-col gap-4 border-b border-white/25 pb-4 dark:border-white/10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="inline-flex rounded-full border border-[rgba(233,214,202,0.45)] bg-[rgba(247,238,232,0.46)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[rgba(97,76,69,0.8)] dark:border-[rgba(176,187,201,0.26)] dark:bg-[rgba(37,43,51,0.64)] dark:text-[rgba(202,214,226,0.78)]">
              {block.category}
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">{block.title}</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{block.description}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button onClick={onFlip} variant="secondary">
              {isCodeVisible ? 'Show preview' : 'Flip to code'}
            </Button>
            <Button onClick={onClose} variant="ghost">
              Close
            </Button>
          </div>
        </header>

        <section className="relative mt-4 max-h-[70vh] overflow-auto rounded-2xl border border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.34)] p-4 dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)]">
          {isCodeVisible ? (
            <div className="relative">
              <button
                className="absolute right-0 top-0 rounded-lg border border-[rgba(233,214,202,0.5)] bg-[rgba(247,238,232,0.7)] px-2.5 py-1 text-xs font-medium text-[rgba(73,55,49,0.85)] transition-all hover:bg-[rgba(247,238,232,0.9)] dark:border-[rgba(176,187,201,0.3)] dark:bg-[rgba(37,43,51,0.7)] dark:text-[rgba(202,214,226,0.85)] dark:hover:bg-[rgba(37,43,51,0.9)]"
                onClick={onCopyCode}
                type="button"
              >
                {copiedBlockId === block.id ? 'Copied!' : 'Copy'}
              </button>
              <pre className="overflow-auto">
                <code className="whitespace-pre-wrap font-mono text-[13px] leading-6 text-slate-800 dark:text-slate-100">{block.code}</code>
              </pre>
            </div>
          ) : (
            <block.Preview />
          )}
        </section>
      </div>
    </div>,
    document.body,
  )
}
