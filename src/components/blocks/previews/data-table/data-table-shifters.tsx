import { useState } from 'react'

const titleText = 'preview-title'

type TableSort = 'name' | 'status'

const tableRows = [
  { id: 'ord-1042', name: 'Ari Cohen', status: 'Paid', total: '$320' },
  { id: 'ord-1043', name: 'Dana Levi', status: 'Pending', total: '$128' },
  { id: 'ord-1044', name: 'Noam Bar', status: 'Refunded', total: '$74' },
]

export const DataTableShifters = () => {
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
        <div className="preview-segmented inline-flex p-1">
          <button className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${sortBy === 'name' ? 'preview-surface-active' : ''}`} onClick={() => setSortBy('name')} type="button">
            Name
          </button>
          <button className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${sortBy === 'status' ? 'preview-surface-active' : ''}`} onClick={() => setSortBy('status')} type="button">
            Status
          </button>
        </div>
      </div>
      <div className="preview-surface-inactive overflow-hidden rounded-2xl">
        <table className="w-full text-left text-xs">
          <thead className="preview-table-head">
            <tr>
              <th className="px-2 py-2">Order</th>
              <th className="px-2 py-2">Customer</th>
              <th className="px-2 py-2">Status</th>
              <th className="px-2 py-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {sortedRows.map((row) => (
              <tr className="preview-row" key={row.id}>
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
