import { useState } from 'react'
import { Button } from '../../../ui/Button'

const softText = 'preview-copy'

const titleText = 'preview-title'

const inputClass = 'preview-input rounded-xl px-3 py-2 text-sm outline-none transition-all duration-200'

export const NewsletterSignupPreview = () => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  return (
    <form
      className="grid max-w-md gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        if (email.trim()) {
          setSubmitted(true)
        }
      }}
    >
      <h3 className={titleText}>Weekly Product Notes</h3>
      <p className={softText}>One clean UI pattern every Thursday.</p>
      <input className={inputClass} onChange={(event) => setEmail(event.target.value)} placeholder="name@studio.com" value={email} />
      <Button variant="primary">Subscribe</Button>
      {submitted && <p className="text-sm font-medium preview-copy">Subscribed successfully.</p>}
    </form>
  )
}
