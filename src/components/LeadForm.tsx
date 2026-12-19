import { useState } from 'react'
import type { FormEvent } from 'react'
import { trackEvent } from '../lib/analytics'

const whatsappNumber = '254754787040'
const contactEmail = 'inventraltech@gmail.com'

type Props = { product: string; prompt: string }

type Lead = { name: string; email: string; organisation: string; message: string }

export default function LeadForm({ product, prompt }: Props) {
  const [lead, setLead] = useState<Lead>({ name: '', email: '', organisation: '', message: '' })
  const [ready, setReady] = useState(false)
  const [error, setError] = useState('')
  const set = (key: keyof Lead) => (event: { target: { value: string } }) => setLead((current) => ({ ...current, [key]: event.target.value }))

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!lead.name.trim() || !/^\S+@\S+\.\S+$/.test(lead.email) || lead.message.trim().length < 10) {
      setError('Add your name, a valid email and a short description so we can respond.')
      return
    }
    setError('')
    setReady(true)
    trackEvent('lead_form_submit', { product, lead_type: 'product_inquiry' })
  }

  const message = [
    `Hello Inventral Tech, my name is ${lead.name}.`,
    `I am interested in ${product}.`,
    lead.organisation ? `Organisation: ${lead.organisation}` : '',
    `Message: ${lead.message}`,
    `Reply email: ${lead.email}`,
  ].filter(Boolean).join('\n')
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
  const emailLink = `mailto:${contactEmail}?subject=${encodeURIComponent(`${product} inquiry from ${lead.name}`)}&body=${encodeURIComponent(message)}`

  if (ready) {
    return (
      <div className="lead-form__ready" role="status">
        <h3>Your inquiry is ready.</h3>
        <p>Choose the quickest way to send it to Inventral Tech.</p>
        <div className="row">
          <a className="btn btn--whatsapp" href={whatsappLink} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_click', { source: 'product_lead_form', product })}>Send on WhatsApp</a>
          <a className="btn btn--ghost" href={emailLink} onClick={() => trackEvent('email_click', { source: 'product_lead_form', product })}>Send by email</a>
        </div>
      </div>
    )
  }

  return (
    <form className="lead-form" onSubmit={submit} noValidate>
      <div className="lead-form__head"><div><p className="eyebrow">Start a conversation</p><h3>{prompt}</h3></div><span className="pill"><i />No obligation</span></div>
      <div className="lead-form__grid">
        <label>Name<input value={lead.name} onChange={set('name')} placeholder="Your name" autoComplete="name" /></label>
        <label>Email<input type="email" value={lead.email} onChange={set('email')} placeholder="name@example.com" autoComplete="email" /></label>
        <label className="lead-form__full">Organisation <span>(optional)</span><input value={lead.organisation} onChange={set('organisation')} placeholder="Business or organisation" autoComplete="organization" /></label>
        <label className="lead-form__full">How can we help?<textarea value={lead.message} onChange={set('message')} placeholder="Tell us what you want to achieve." /></label>
      </div>
      {error && <p className="lead-form__error" role="alert">{error}</p>}
      <div className="lead-form__foot"><button className="btn btn--primary" type="submit">Prepare my inquiry</button><small>We will open WhatsApp or email with your message. Nothing is stored on this website.</small></div>
    </form>
  )
}
