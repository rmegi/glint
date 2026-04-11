import { useState } from 'react'
const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

export const DropdownMenuPreview = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [lastAction, setLastAction] = useState('None')

  const menuActions = ['Edit', 'Duplicate', 'Archive']

  return (
    <div className="relative grid gap-3">
      <h3 className={titleText}>Dropdown Menu</h3>
      <button className="w-fit rounded-xl border border-[rgba(233,214,202,0.45)] bg-[rgba(247,238,232,0.46)] px-3 py-2 text-sm font-semibold text-[rgba(82,63,57,0.84)] dark:border-[rgba(176,187,201,0.26)] dark:bg-[rgba(37,43,51,0.64)] dark:text-[rgba(229,236,244,0.88)]" onClick={() => setIsOpen((value) => !value)} type="button">
        Actions
      </button>
      {isOpen && (
        <div className="absolute left-0 top-20 z-20 grid min-w-40 gap-1 rounded-xl border border-[rgba(233,214,202,0.45)] bg-[rgba(246,236,229,0.66)] p-2 shadow-[0_20px_30px_-24px_rgba(73,55,49,0.5)] backdrop-blur-[20px] dark:border-[rgba(176,187,201,0.26)] dark:bg-[rgba(40,46,56,0.76)]">
          {menuActions.map((action) => (
            <button
              className="rounded-lg px-3 py-1.5 text-left text-sm text-[rgba(88,68,61,0.84)] hover:bg-[rgba(248,240,234,0.62)] dark:text-[rgba(220,230,240,0.82)] dark:hover:bg-[rgba(58,66,77,0.76)]"
              key={action}
              onClick={() => {
                setLastAction(action)
                setIsOpen(false)
              }}
              type="button"
            >
              {action}
            </button>
          ))}
        </div>
      )}
      <p className="text-sm text-[rgba(115,84,73,0.86)] dark:text-[rgba(210,221,233,0.8)]">Last action: {lastAction}</p>
    </div>
  )
}
