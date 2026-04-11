import { useState } from 'react'
import { Button } from '../../ui/Button'

const softText = 'text-sm text-[rgba(96,75,68,0.78)] dark:text-[rgba(203,214,226,0.76)]'

const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

const inputClass =
  'w-full rounded-xl border border-[rgba(233,214,202,0.45)] bg-[rgba(247,238,232,0.46)] px-3 py-2 text-sm text-[rgba(71,54,48,0.88)] outline-none transition-all duration-200 placeholder:text-[rgba(109,88,80,0.65)] focus:border-[rgba(218,183,164,0.72)] focus:ring-2 focus:ring-[rgba(218,183,164,0.28)] dark:border-[rgba(178,190,204,0.28)] dark:bg-[rgba(36,42,50,0.62)] dark:text-[rgba(233,239,246,0.9)] dark:placeholder:text-[rgba(173,185,199,0.62)] dark:focus:ring-[rgba(124,152,181,0.32)]'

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
      {submitted && <p className="text-sm font-medium text-[rgba(115,84,73,0.86)] dark:text-[rgba(210,221,233,0.8)]">Subscribed successfully.</p>}
    </form>
  )
}
