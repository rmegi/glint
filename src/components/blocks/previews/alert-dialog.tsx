import { useState } from 'react'
import { Button } from '../../ui/Button'

const glassPanel =
  'rounded-2xl border border-[rgba(238,223,211,0.45)] bg-[rgba(223,205,193,0.38)] p-3 shadow-[0_20px_36px_-30px_rgba(70,53,45,0.35)] backdrop-blur-[18px] dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(31,36,43,0.62)]'

const softText = 'text-sm text-[rgba(96,75,68,0.78)] dark:text-[rgba(203,214,226,0.76)]'

const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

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
