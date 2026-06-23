import type { UiBlock } from '../../data/blocks'
import { cn } from '../../lib/cn'
import { BadgeShifters } from '../ui/BadgeShifters'
import { ButtonShifters } from '../ui/ButtonShifters'
import { CardShifters } from '../ui/CardShifters'

type BlockCardShiftersProps = {
  block: UiBlock
  className?: string
}

export const BlockCardShifters = ({ block, className = '' }: BlockCardShiftersProps) => (
  <CardShifters className={cn('grid gap-5 p-5 sm:p-6', className)} tone="strong">
    <div className="grid gap-3 border-b border-[var(--color-border)] pb-4">
      <div className="flex flex-wrap items-center gap-2">
        <BadgeShifters variant="accent">{block.category}</BadgeShifters>
        {block.tags.slice(0, 2).map((tag) => (
          <BadgeShifters key={`${block.id}-${tag}`} variant="outline">
            {tag}
          </BadgeShifters>
        ))}
      </div>
      <div className="grid gap-1">
        <h3 className="shifters-title text-2xl">{block.title}</h3>
        <p className="shifters-copy max-w-2xl text-sm">{block.description}</p>
      </div>
    </div>

    <div className="grid gap-2">
      <div className="shifters-kicker">Preview</div>
      <div className="shifters-preview-frame">
        <div className="component-preview-theme w-[112%] origin-top-left scale-[0.9] p-4">
          <block.Preview />
        </div>
      </div>
    </div>

    <div className="flex items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4">
      <span className="shifters-meta">Parallel Shifters variant</span>
      <ButtonShifters size="sm" variant="secondary">
        Review component
      </ButtonShifters>
    </div>
  </CardShifters>
)
