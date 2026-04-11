import { useState } from 'react'
const softText = 'text-sm text-[rgba(96,75,68,0.78)] dark:text-[rgba(203,214,226,0.76)]'

const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

const glassToggleBase = 'rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all duration-200'

const glassToggleActive =
  'border-[rgba(233,214,202,0.6)] bg-[rgba(245,234,226,0.58)] text-[rgba(73,55,49,0.9)] dark:border-[rgba(186,197,211,0.34)] dark:bg-[rgba(48,55,65,0.72)] dark:text-[rgba(233,238,244,0.9)]'

const glassToggleInactive =
  'border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] text-[rgba(96,75,68,0.76)] dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)] dark:text-[rgba(197,208,220,0.74)]'

const fileRows = [
  { id: 'john-snow-pitch', name: 'JohnSnow-Pitch.pdf', size: '2.4 MB' },
  { id: 'john-snow-kit', name: 'JohnSnow-Brand.zip', size: '18.9 MB' },
  { id: 'john-snow-notes', name: 'JohnSnow-Notes.md', size: '84 KB' },
]

export const FileCardPreview = () => {
  const [activeFileId, setActiveFileId] = useState(fileRows[0].id)
  const [lastAction, setLastAction] = useState('Preview')

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>File Card</h3>
      <div className="grid gap-2">
        {fileRows.map((file) => (
          <button
            className={`grid grid-cols-[1fr_auto] items-center gap-2 rounded-2xl border px-3 py-2 text-left transition-all duration-200 ${
              activeFileId === file.id ? glassToggleActive : glassToggleInactive
            }`}
            key={file.id}
            onClick={() => setActiveFileId(file.id)}
            type="button"
          >
            <div>
              <p className="text-sm font-semibold">{file.name}</p>
              <p className="text-xs opacity-80">{file.size}</p>
            </div>
            <span className="text-[11px] opacity-80">⋯</span>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <button
          className={`${glassToggleBase} ${glassToggleActive}`}
          onClick={() => setLastAction('Preview')}
          type="button"
        >
          Preview
        </button>
        <button
          className={`${glassToggleBase} ${glassToggleInactive}`}
          onClick={() => setLastAction('Download')}
          type="button"
        >
          Download
        </button>
      </div>
      <p className={softText}>Last action: {lastAction}</p>
    </div>
  )
}
