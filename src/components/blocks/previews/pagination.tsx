import { useState } from 'react'
const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

export const PaginationPreview = () => {
  const totalPages = 8
  const [page, setPage] = useState(3)

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Pagination</h3>
      <div className="flex flex-wrap gap-2">
        <button className="rounded-lg border border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] px-2.5 py-1 text-xs font-semibold dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)]" onClick={() => setPage((current) => Math.max(1, current - 1))} type="button">
          Prev
        </button>
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
          <button
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
              page === pageNumber
                ? 'border-[rgba(233,214,202,0.6)] bg-[rgba(245,234,226,0.58)] text-[rgba(73,55,49,0.9)] dark:border-[rgba(186,197,211,0.34)] dark:bg-[rgba(48,55,65,0.72)] dark:text-[rgba(233,238,244,0.9)]'
                : 'border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] text-[rgba(96,75,68,0.76)] dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)] dark:text-[rgba(197,208,220,0.74)]'
            }`}
            key={pageNumber}
            onClick={() => setPage(pageNumber)}
            type="button"
          >
            {pageNumber}
          </button>
        ))}
        <button className="rounded-lg border border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] px-2.5 py-1 text-xs font-semibold dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)]" onClick={() => setPage((current) => Math.min(totalPages, current + 1))} type="button">
          Next
        </button>
      </div>
    </div>
  )
}
