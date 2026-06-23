import type { UiBlock } from '../../data/blocks'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'

type BlockCardProps = {
  block: UiBlock
  className?: string
  onOpen: (block: UiBlock) => void
}

export const BlockCard = ({ block, className = '', onOpen }: BlockCardProps) => (
  <article className={cn('ui-panel relative overflow-hidden p-6 transition-transform duration-300 hover:-translate-y-0.5 sm:p-8', className)}>
    <div className="pointer-events-none absolute inset-0 opacity-80" style={{ background: 'var(--panel-sheen)' }} />
    <div className="relative">
      <span className="ui-pill inline-flex px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">{block.category}</span>
      <h2 className="theme-display mt-3 text-2xl font-semibold tracking-tight text-foreground">{block.title}</h2>
      <p className="mt-2 text-base text-muted-foreground">{block.description}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {block.tags.slice(0, 3).map((tag) => (
          <span className="ui-pill px-2 py-1 text-xs text-muted-foreground" key={`${block.id}-${tag}`}>
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-4 grid gap-2">
        <p className="ui-label">Preview</p>
        <div className="ui-card max-h-[21rem] overflow-hidden">
          <div className="component-preview-theme pointer-events-none w-[112%] origin-top-left scale-[0.9] p-4">
            <block.Preview />
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="ui-pill px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">Live + Code</span>
        <Button className="px-5 py-2.5" onClick={() => onOpen(block)} size="lg" variant="secondary">
          Open and flip
        </Button>
      </div>
    </div>
  </article>
)
