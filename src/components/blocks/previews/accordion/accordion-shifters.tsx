import { useState } from 'react'
const glassPanel = 'preview-panel p-3'

const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

const accordionItems = [
  { id: 'shipping', title: 'Shipping policy', body: 'Standard shipping arrives in 3-5 business days.' },
  { id: 'returns', title: 'Returns', body: 'Returns are accepted within 30 days.' },
  { id: 'support', title: 'Support', body: 'Support is available over chat and email.' },
]

export const AccordionShifters = () => {
  const [openItem, setOpenItem] = useState('shipping')

  return (
    <div className="grid gap-2">
      <h3 className={titleText}>Accordion</h3>
      {accordionItems.map((item) => (
        <section className={glassPanel} key={item.id}>
          <button className="flex w-full items-center justify-between text-left text-sm font-semibold text-slate-800 dark:text-slate-100" onClick={() => setOpenItem((current) => (current === item.id ? '' : item.id))} type="button">
            <span>{item.title}</span>
            <span>{openItem === item.id ? '−' : '+'}</span>
          </button>
          {openItem === item.id && <p className="mt-2 text-sm text-[rgba(96,75,68,0.78)] dark:text-[rgba(203,214,226,0.76)]">{item.body}</p>}
        </section>
      ))}
    </div>
  )
}
