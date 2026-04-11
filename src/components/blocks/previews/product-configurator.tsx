import { useState } from 'react'
const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

const finishOptions = ['Silver', 'Graphite', 'Blue']

const storageOptions = ['256GB', '512GB', '1TB']

export const ProductConfiguratorPreview = () => {
  const [finish, setFinish] = useState(finishOptions[0])
  const [storage, setStorage] = useState(storageOptions[1])

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Product Configurator</h3>
      <div className="grid gap-2">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">Finish</p>
        <div className="flex flex-wrap gap-2">
          {finishOptions.map((option) => (
            <button
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                finish === option
                  ? 'border-[rgba(233,214,202,0.6)] bg-[rgba(245,234,226,0.58)] text-[rgba(73,55,49,0.9)] dark:border-[rgba(186,197,211,0.34)] dark:bg-[rgba(48,55,65,0.72)] dark:text-[rgba(233,238,244,0.9)]'
                  : 'border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] text-[rgba(96,75,68,0.76)] dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)] dark:text-[rgba(197,208,220,0.74)]'
              }`}
              key={option}
              onClick={() => setFinish(option)}
              type="button"
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-2">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">Storage</p>
        <div className="flex flex-wrap gap-2">
          {storageOptions.map((option) => (
            <button
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                storage === option
                  ? 'border-[rgba(233,214,202,0.6)] bg-[rgba(245,234,226,0.58)] text-[rgba(73,55,49,0.9)] dark:border-[rgba(186,197,211,0.34)] dark:bg-[rgba(48,55,65,0.72)] dark:text-[rgba(233,238,244,0.9)]'
                  : 'border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] text-[rgba(96,75,68,0.76)] dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)] dark:text-[rgba(197,208,220,0.74)]'
              }`}
              key={option}
              onClick={() => setStorage(option)}
              type="button"
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
