import { useState } from 'react'
import { ButtonShifters } from '../../../ui/ButtonShifters'

const glassPanel = 'preview-panel p-3'

const softText = 'preview-copy'

const titleText = 'preview-title'

export const AlertDialogShifters = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [didArchive, setDidArchive] = useState(false)

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Alert Dialog</h3>
      <ButtonShifters onClick={() => setIsDialogOpen(true)} variant="secondary">
        Archive project
      </ButtonShifters>
      {didArchive && <p className="text-sm font-medium preview-copy">Project archived.</p>}
      {isDialogOpen && (
        <div className={glassPanel}>
          <p className={softText}>Archive "Acme Landing" permanently?</p>
          <div className="mt-2 flex gap-2">
            <ButtonShifters onClick={() => setIsDialogOpen(false)} variant="ghost">
              Cancel
            </ButtonShifters>
            <ButtonShifters
              onClick={() => {
                setDidArchive(true)
                setIsDialogOpen(false)
              }}
              variant="primary"
            >
              Confirm
            </ButtonShifters>
          </div>
        </div>
      )}
    </div>
  )
}
