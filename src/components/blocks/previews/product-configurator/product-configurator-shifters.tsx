import { useState } from 'react'
const titleText = 'preview-title'

const finishOptions = ['Silver', 'Graphite', 'Blue']

const storageOptions = ['256GB', '512GB', '1TB']

export const ProductConfiguratorShifters = () => {
  const [finish, setFinish] = useState(finishOptions[0])
  const [storage, setStorage] = useState(storageOptions[1])

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Product Configurator</h3>
      <div className="grid gap-2">
        <p className="text-xs font-bold uppercase tracking-[0.08em] preview-muted-copy">Finish</p>
        <div className="flex flex-wrap gap-2">
          {finishOptions.map((option) => (
            <button
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                finish === option
                  ? 'preview-surface-active'
                  : 'preview-surface-inactive'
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
        <p className="text-xs font-bold uppercase tracking-[0.08em] preview-muted-copy">Storage</p>
        <div className="flex flex-wrap gap-2">
          {storageOptions.map((option) => (
            <button
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                storage === option
                  ? 'preview-surface-active'
                  : 'preview-surface-inactive'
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
