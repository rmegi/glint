import type { UiBlock } from '../../data/blocks'
import { Button } from '../ui/Button'

type BlockCardProps = {
  block: UiBlock
  className?: string
  onOpen: (block: UiBlock) => void
}

export const BlockCard = ({ block, className = '', onOpen }: BlockCardProps) => (
  <article
    className={`relative overflow-hidden rounded-3xl border border-[rgba(238,223,211,0.46)] bg-[rgba(223,205,193,0.36)] p-6 shadow-[0_24px_45px_-34px_rgba(72,52,45,0.44)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_30px_52px_-30px_rgba(113,82,70,0.38)] dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(31,36,43,0.62)] dark:shadow-[0_30px_50px_-36px_rgba(26,18,16,0.72)] sm:p-8 ${className}`.trim()}
  >
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-transparent dark:from-white/10" />
    <div className="relative">
      <p className="inline-flex rounded-full border border-[rgba(233,214,202,0.45)] bg-[rgba(247,238,232,0.46)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[rgba(97,76,69,0.8)] dark:border-[rgba(176,187,201,0.26)] dark:bg-[rgba(37,43,51,0.64)] dark:text-[rgba(202,214,226,0.78)]">
        {block.category}
      </p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">{block.title}</h2>
      <p className="mt-2 text-base text-slate-600 dark:text-slate-300">{block.description}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {block.tags.slice(0, 3).map((tag) => (
          <span
            className="rounded-full border border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] px-2 py-1 text-xs text-[rgba(96,75,68,0.76)] dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)] dark:text-[rgba(197,208,220,0.74)]"
            key={`${block.id}-${tag}`}
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-4 grid gap-2">
        <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">Preview</p>
        <div className="max-h-[21rem] overflow-hidden rounded-2xl border border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.34)] dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)]">
          <div className="pointer-events-none w-[112%] origin-top-left scale-[0.9] p-4">
            <block.Preview />
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="rounded-full border border-[rgba(233,214,202,0.45)] bg-[rgba(247,238,232,0.46)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[rgba(97,76,69,0.8)] dark:border-[rgba(176,187,201,0.26)] dark:bg-[rgba(37,43,51,0.64)] dark:text-[rgba(202,214,226,0.78)]">
          Live + Code
        </span>
        <Button className="px-5 py-2.5 text-base" onClick={() => onOpen(block)} variant="secondary">
          Open and flip
        </Button>
      </div>
    </div>
  </article>
)
