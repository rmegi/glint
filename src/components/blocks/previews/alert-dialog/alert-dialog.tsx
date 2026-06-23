import { useState } from 'react'
import { Button } from '../../../ui/Button'

const glassPanel = 'preview-panel p-3'

const softText = 'preview-copy'

const titleText = 'preview-title'

export const AlertDialogPreview = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [didArchive, setDidArchive] = useState(false)

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Alert Dialog</h3>
      <Button onClick={() => setIsDialogOpen(true)} variant="secondary">
        Archive project
      </Button>
      {didArchive && <p className="text-sm font-medium text-[rgba(115,84,73,0.86)] dark:text-[rgba(210,221,233,0.8)]">Project archived.</p>}
      {isDialogOpen && (
        <div className={glassPanel}>
          <p className={softText}>Archive "Acme Landing" permanently?</p>
          <div className="mt-2 flex gap-2">
            <Button onClick={() => setIsDialogOpen(false)} variant="ghost">
              Cancel
            </Button>
            <Button
              onClick={() => {
                setDidArchive(true)
                setIsDialogOpen(false)
              }}
              variant="primary"
            >
              Confirm
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
