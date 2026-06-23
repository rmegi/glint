import { useMemo, useState } from 'react'
import { uiBlocksShifters } from '../data/blocksShifters'
import { BlockCardShifters } from './blocks/BlockCardShifters'
import { BadgeShifters } from './ui/BadgeShifters'
import { ButtonShifters } from './ui/ButtonShifters'
import { CardShifters } from './ui/CardShifters'
import { InputFieldShifters, SelectFieldShifters, TextareaFieldShifters } from './ui/FieldShifters'

const categoryOrder = ['Application', 'Commerce', 'Forms', 'Marketing'] as const

export const ShiftersShowcase = () => {
  const [activeCategory, setActiveCategory] = useState<(typeof categoryOrder)[number] | 'All'>('All')

  const blocks = useMemo(
    () => uiBlocksShifters.filter((block) => activeCategory === 'All' || block.category === activeCategory),
    [activeCategory],
  )

  return (
    <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1480px] flex-col gap-8 px-4 py-6 sm:px-8 sm:py-8">
      <section className="shifters-hero">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
          <div className="grid gap-5">
            <div className="flex flex-wrap items-center gap-2">
              <BadgeShifters variant="accent">Shifters System</BadgeShifters>
              <BadgeShifters variant="outline">Parallel component set</BadgeShifters>
            </div>
            <div className="grid gap-3">
              <h1 className="shifters-title max-w-3xl text-4xl sm:text-5xl">
                Structured components for robotics, systems operations, and premium enterprise product surfaces.
              </h1>
              <p className="shifters-copy max-w-2xl text-base">
                Same product DNA, translated into a harder, more operational visual language with disciplined framing,
                stronger hierarchy, and restrained orange emphasis.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonShifters size="lg" variant="primary">
                Primary action
              </ButtonShifters>
              <ButtonShifters size="lg" variant="secondary">
                Control action
              </ButtonShifters>
              <ButtonShifters size="lg" variant="ghost">
                Secondary link
              </ButtonShifters>
            </div>
          </div>

          <CardShifters className="grid gap-4 p-5 sm:p-6" tone="strong">
            <div className="grid gap-1 border-b border-[var(--color-border)] pb-4">
              <p className="shifters-kicker">Primitive preview</p>
              <h2 className="shifters-title text-xl">Inputs, labels, and supporting controls</h2>
            </div>
            <div className="grid gap-4">
              <InputFieldShifters hint="Structured field treatment with tactical focus states." label="Project name" placeholder="Atlas program" />
              <SelectFieldShifters
                hint="Shared semantic tokens drive all field chrome."
                label="Operational mode"
                options={[
                  { label: 'Mission control', value: 'mission-control' },
                  { label: 'Engineering review', value: 'engineering-review' },
                  { label: 'Investor briefing', value: 'investor-briefing' },
                ]}
              />
              <TextareaFieldShifters
                hint="Dense but readable supporting text hierarchy."
                label="Brief"
                placeholder="Summarize the current system state, risks, and upcoming milestones."
              />
            </div>
          </CardShifters>
        </div>
      </section>

      <section className="grid gap-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="grid gap-1">
            <p className="shifters-kicker">Component showcase</p>
            <h2 className="shifters-title text-2xl">Shifters block variants</h2>
          </div>
          <div className="shifters-segmented flex flex-wrap gap-1 p-1">
            <button
              className={activeCategory === 'All' ? 'shifters-segmented-active px-3 py-2 text-xs uppercase tracking-[0.14em]' : 'shifters-segmented-item px-3 py-2 text-xs uppercase tracking-[0.14em]'}
              onClick={() => setActiveCategory('All')}
              type="button"
            >
              All
            </button>
            {categoryOrder.map((category) => (
              <button
                className={activeCategory === category ? 'shifters-segmented-active px-3 py-2 text-xs uppercase tracking-[0.14em]' : 'shifters-segmented-item px-3 py-2 text-xs uppercase tracking-[0.14em]'}
                key={category}
                onClick={() => setActiveCategory(category)}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-2">
          {blocks.map((block) => (
            <BlockCardShifters block={block} key={block.id} />
          ))}
        </div>
      </section>
    </main>
  )
}
