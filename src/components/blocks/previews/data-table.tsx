import { useState } from 'react'

const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

type TableSort = 'name' | 'status'

const tableRows = [
  { id: 'ord-1042', name: 'Ari Cohen', status: 'Paid', total: '$320' },
  { id: 'ord-1043', name: 'Dana Levi', status: 'Pending', total: '$128' },
  { id: 'ord-1044', name: 'Noam Bar', status: 'Refunded', total: '$74' },
]

export const DataTablePreview = () => {
  const [sortBy, setSortBy] = useState<TableSort>('name')

  const sortedRows = [...tableRows].sort((left, right) => {
    if (sortBy === 'name') {
      return left.name.localeCompare(right.name)
    }

    return left.status.localeCompare(right.status)
  })

  return (
    <div className="grid gap-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className={titleText}>Data Table</h3>
        <div className="inline-flex rounded-xl border border-[rgba(228,210,198,0.45)] bg-[rgba(225,206,193,0.35)] p-1 backdrop-blur-[18px] dark:border-[rgba(174,186,200,0.26)] dark:bg-[rgba(39,45,53,0.56)]">
          <button className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${sortBy === 'name' ? 'bg-[rgba(247,239,233,0.68)] text-[rgba(77,58,52,0.9)] dark:bg-[rgba(58,66,77,0.7)] dark:text-[rgba(236,241,247,0.92)]' : ''}`} onClick={() => setSortBy('name')} type="button">
            Name
          </button>
          <button className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${sortBy === 'status' ? 'bg-[rgba(247,239,233,0.68)] text-[rgba(77,58,52,0.9)] dark:bg-[rgba(58,66,77,0.7)] dark:text-[rgba(236,241,247,0.92)]' : ''}`} onClick={() => setSortBy('status')} type="button">
            Status
          </button>
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl border border-[rgba(233,214,202,0.38)] dark:border-[rgba(173,184,197,0.24)]">
        <table className="w-full text-left text-xs">
          <thead className="bg-[rgba(246,236,229,0.56)] text-[rgba(109,88,80,0.7)] dark:bg-[rgba(52,60,71,0.72)] dark:text-[rgba(186,199,212,0.68)]">
            <tr>
              <th className="px-2 py-2">Order</th>
              <th className="px-2 py-2">Customer</th>
              <th className="px-2 py-2">Status</th>
              <th className="px-2 py-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {sortedRows.map((row) => (
              <tr className="border-t border-[rgba(233,214,202,0.28)] text-[rgba(88,68,61,0.82)] dark:border-[rgba(168,179,193,0.2)] dark:text-[rgba(220,230,240,0.82)]" key={row.id}>
                <td className="px-2 py-2">{row.id}</td>
                <td className="px-2 py-2">{row.name}</td>
                <td className="px-2 py-2">{row.status}</td>
                <td className="px-2 py-2">{row.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
