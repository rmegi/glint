import { useState } from 'react'
const glassPanel = 'preview-panel p-3'

const titleText = 'preview-title'

export const SkeletonShifters = () => {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Skeleton</h3>
      <button className="preview-button-lite w-fit rounded-xl px-3 py-2 text-sm font-semibold" onClick={() => setIsLoading((value) => !value)} type="button">
        {isLoading ? 'Show content' : 'Show loading'}
      </button>
      <div className={glassPanel}>
        {isLoading ? (
          <div className="grid gap-2">
            <div className="h-9 w-9 animate-pulse rounded-full bg-[rgba(241,228,219,0.72)] dark:bg-[rgba(70,79,92,0.72)]" />
            <div className="h-2 w-1/2 animate-pulse rounded-full bg-[rgba(241,228,219,0.72)] dark:bg-[rgba(70,79,92,0.72)]" />
            <div className="h-2 animate-pulse rounded-full bg-[rgba(241,228,219,0.72)] dark:bg-[rgba(70,79,92,0.72)]" />
            <div className="h-2 animate-pulse rounded-full bg-[rgba(241,228,219,0.72)] dark:bg-[rgba(70,79,92,0.72)]" />
          </div>
        ) : (
          <div>
            <h4 className="text-sm font-semibold preview-strong">Design sync complete</h4>
            <p className="mt-1 text-sm text-[rgba(96,75,68,0.78)] dark:text-[rgba(203,214,226,0.76)]">All UI blocks are up to date with the latest component states.</p>
          </div>
        )}
      </div>
    </div>
  )
}
