import type { UiBlock } from '../../data/blocks'
import { Button } from '../ui/Button'

type BlockCardProps = {
  block: UiBlock
  className?: string
  onOpen: (block: UiBlock) => void
}

export const BlockCard = ({ block, className = '', onOpen }: BlockCardProps) => (
  <article
    className={`relative overflow-hidden rounded-3xl border border-white/35 bg-white/35 p-5 shadow-[0_24px_45px_-34px_rgba(15,23,42,0.45)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_28px_50px_-32px_rgba(37,99,235,0.3)] dark:border-white/15 dark:bg-slate-900/35 dark:shadow-[0_30px_50px_-36px_rgba(0,0,0,0.75)] sm:p-6 ${className}`.trim()}
  >
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-transparent dark:from-white/10" />
    <div className="relative">
      <p className="inline-flex rounded-full border border-white/40 bg-white/55 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-slate-600 dark:border-white/20 dark:bg-slate-900/45 dark:text-slate-300">
        {block.category}
      </p>
      <h2 className="mt-3 text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">{block.title}</h2>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{block.description}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {block.tags.slice(0, 3).map((tag) => (
          <span
            className="rounded-full border border-white/35 bg-white/50 px-2 py-1 text-xs text-slate-600 dark:border-white/20 dark:bg-slate-900/40 dark:text-slate-300"
            key={`${block.id}-${tag}`}
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-4 grid gap-2">
        <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">Preview</p>
        <div className="max-h-52 overflow-hidden rounded-2xl border border-white/35 bg-white/45 dark:border-white/20 dark:bg-slate-900/45">
          <div className="pointer-events-none w-[122%] origin-top-left scale-[0.82] p-3">
            <block.Preview />
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="rounded-full border border-white/35 bg-white/55 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-slate-600 dark:border-white/20 dark:bg-slate-900/45 dark:text-slate-300">
          Live + Code
        </span>
        <Button onClick={() => onOpen(block)} variant="secondary">
          Open and flip
        </Button>
      </div>
    </div>
  </article>
)
