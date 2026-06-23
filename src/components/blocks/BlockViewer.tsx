import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import type { UiBlock } from '../../data/blocks'
import { cn } from '../../lib/cn'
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
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-overlay p-4 backdrop-blur-md" onClick={onClose} role="presentation">
      <div
        className="ui-panel relative w-full max-w-5xl overflow-hidden p-4"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <div className="pointer-events-none absolute inset-0 opacity-80" style={{ background: 'var(--panel-sheen)' }} />
        <header className="relative flex flex-col gap-4 border-b border-divider pb-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <span className="ui-pill inline-flex px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">{block.category}</span>
            <h3 className="theme-display mt-2 text-2xl font-semibold tracking-tight text-foreground">{block.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{block.description}</p>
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

        <section className="ui-card relative mt-4 max-h-[70vh] overflow-auto p-4">
          {isCodeVisible ? (
            <div className="relative">
              <button
                className={cn('ui-button ui-button-secondary absolute right-0 top-0 rounded-lg px-2.5 py-1 text-xs font-medium')}
                onClick={onCopyCode}
                type="button"
              >
                {copiedBlockId === block.id ? 'Copied!' : 'Copy'}
              </button>
              <pre className="overflow-auto">
                <code className="theme-mono whitespace-pre-wrap text-[13px] leading-6 text-foreground">{block.code}</code>
              </pre>
            </div>
          ) : (
            <div className="component-preview-theme">
              <block.Preview />
            </div>
          )}
        </section>
      </div>
    </div>,
    document.body,
  )
}
