import { useState } from 'react'
const softText = 'preview-copy'

const titleText = 'preview-title'

const glassToggleBase = 'rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all duration-200'

const glassToggleActive = 'preview-surface-active'

const glassToggleInactive = 'preview-surface-inactive'

const fileRows = [
  { id: 'john-snow-pitch', name: 'JohnSnow-Pitch.pdf', size: '2.4 MB' },
  { id: 'john-snow-kit', name: 'JohnSnow-Brand.zip', size: '18.9 MB' },
  { id: 'john-snow-notes', name: 'JohnSnow-Notes.md', size: '84 KB' },
]

export const FileCardShifters = () => {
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
