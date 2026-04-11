import { useState } from 'react'
const glassPanel =
  'rounded-2xl border border-[rgba(238,223,211,0.45)] bg-[rgba(223,205,193,0.38)] p-3 shadow-[0_20px_36px_-30px_rgba(70,53,45,0.35)] backdrop-blur-[18px] dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(31,36,43,0.62)]'

const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

export const SkeletonPreview = () => {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Skeleton</h3>
      <button className="w-fit rounded-xl border border-[rgba(233,214,202,0.45)] bg-[rgba(247,238,232,0.46)] px-3 py-2 text-sm font-semibold text-[rgba(82,63,57,0.84)] dark:border-[rgba(176,187,201,0.26)] dark:bg-[rgba(37,43,51,0.64)] dark:text-[rgba(229,236,244,0.88)]" onClick={() => setIsLoading((value) => !value)} type="button">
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
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Design sync complete</h4>
            <p className="mt-1 text-sm text-[rgba(96,75,68,0.78)] dark:text-[rgba(203,214,226,0.76)]">All UI blocks are up to date with the latest component states.</p>
          </div>
        )}
      </div>
    </div>
  )
}
