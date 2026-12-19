import { useState } from 'react'
import type { FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import Button from '../components/Button'
import Glass from '../components/Glass'
import type { Inquiry } from '../services/inquiries'
import { trackEvent } from '../lib/analytics'

const topics = ['Software', 'Website', 'Web application', 'AI', 'IoT or automation', 'Digital solutions', 'Research', 'Something else']
const bizOptions = [
  { t: 'Request a quote', d: 'Discuss a new software or digital project.', topic: 'Request a quote' },
  { t: 'Book a demo', d: 'See one of Inventral Tech’s independent products.', topic: 'Book a demo' },
  { t: 'Partnerships', d: 'Work with us on something bigger than one project.', topic: 'Partnership' },
  { t: 'Product collaboration', d: 'Smart Rentals or a product idea of your own.', topic: 'Product collaboration' },
  { t: 'Smart Rentals', d: 'Ask about the live Smart Rentals application.', topic: 'Smart Rentals' },
  { t: 'Inventral Wi-Fi', d: 'Ask about the Inventral Wi-Fi billing and network management platform.', topic: 'Inventral Wi-Fi' },
  { t: 'POS system', d: 'Ask about Inventral Tech’s in-house point-of-sale system.', topic: 'POS system' },
  { t: 'General and press', d: 'Questions, introductions and anything else.', topic: 'General' },
]
const empty: Inquiry = { kind: 'project', name: '', organisation: '', email: '', topic: '', message: '' }
const productTopics: Record<string, string> = {
  'smart-rentals': 'Smart Rentals',
  'wifi-billing': 'Inventral Wi-Fi',
  pos: 'POS system',
}
const whatsappNumber = '254754787040'
const contactEmail = 'inventraltech@gmail.com'

function inquiryMessage(data: Inquiry) {
  return [
    `Hello Inventral Tech, my name is ${data.name}.`,
    data.organisation ? `Organisation: ${data.organisation}` : '',
    data.kind === 'business' ? 'I have a business inquiry.' : 'I have a project inquiry.',
    data.topic ? `Topic: ${data.topic}` : '',
    `Message: ${data.message}`,
    `Reply email: ${data.email}`,
  ].filter(Boolean).join('\n')
}

export default function Contact() {
  const [searchParams] = useSearchParams()
  const productTopic = productTopics[searchParams.get('product') ?? ''] ?? ''
  const intentTopic = searchParams.get('intent') === 'demo' ? 'Book a demo' : searchParams.get('intent') === 'quote' ? 'Request a quote' : ''
  const initialData: Inquiry = { ...empty, kind: productTopic || intentTopic ? 'business' : 'project', topic: productTopic || intentTopic }
  const [data, setData] = useState<Inquiry>(initialData)
  const [state, setState] = useState<'idle' | 'done'>('idle')
  const [errors, setErrors] = useState<string[]>([])
  const business = data.kind === 'business'

  const set = (k: keyof Inquiry) => (e: { target: { value: string } }) => setData((d) => ({ ...d, [k]: e.target.value }))

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const errs: string[] = []
    if (!data.name.trim()) errs.push('Enter your name.')
    if (!/^\S+@\S+\.\S+$/.test(data.email)) errs.push('Enter an email address we can reply to, like name@example.com.')
    if (data.message.trim().length < 10) errs.push('Tell us a little more: write at least a sentence about what you need.')
    setErrors(errs)
    if (errs.length) return
    trackEvent('contact_form_submit', { inquiry_type: data.kind, topic: data.topic || 'unspecified' })
    setState('done')
  }

  const reset = () => { setData(initialData); setState('idle'); setErrors([]) }
  const message = inquiryMessage(data)
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
  const emailLink = `mailto:${contactEmail}?subject=${encodeURIComponent(`${business ? 'Business' : 'Project'} inquiry from ${data.name}`)}&body=${encodeURIComponent(message)}`
  const err = (cond: boolean) => (errors.length && cond ? true : undefined)
  const nameError = errors.find((message) => message.startsWith('Enter your name.'))
  const emailError = errors.find((message) => message.startsWith('Enter an email address'))
  const messageError = errors.find((message) => message.startsWith('Tell us a little more'))

  return (
    <>
      <section className="phead wrap">
        <h1 className="metal">Tell us what you want to build.</h1>
        <p className="lede">Use the inquiry form below for a project, partnership or general question. You can also reach us by email, call or WhatsApp.</p>
      </section>

      <section className="wrap" style={{ paddingBottom: 'clamp(40px,6vw,90px)' }}>
        <div className="contact">
          <aside className="contact__side">
            <div>
              <h3 style={{ marginBottom: 16 }}>Business inquiries</h3>
              <div className="biz">
                {bizOptions.map((b) => (
                  <button key={b.t} type="button" onClick={() => { setData((d) => ({ ...d, kind: 'business', topic: b.topic })); setState('idle'); document.getElementById('inquiry-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' }) }}>
                    <strong>{b.t}</strong><small>{b.d}</small>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 style={{ marginBottom: 16 }}>Contact details</h3>
              <ul className="reach">
                <li><span>Email</span><a className="link" href="mailto:inventraltech@gmail.com">inventraltech@gmail.com</a></li>
                <li><span>Calls / WhatsApp</span><span><a className="link" href="tel:+254754787040">0754787040</a> · <a className="link" href="https://wa.me/254754787040" target="_blank" rel="noopener noreferrer">WhatsApp</a></span></li>
                <li><span>Office</span><span>Nairobi, Kenya</span></li>
              </ul>
              <a className="btn btn--whatsapp" href="https://wa.me/254754787040" target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
            </div>
          </aside>

          {state === 'done' ? (
            <Glass spot={false} className="done" id="inquiry-form" role="status">
              <h2 className="metal">Your message is ready.</h2>
              <p>Choose WhatsApp for the quickest reply, or send the same message by email. Nothing is stored on this website.</p>
              <div className="row">
              <a className="btn btn--whatsapp" href={whatsappLink} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_click', { source: 'contact_form', topic: data.topic || 'unspecified' })}>Send on WhatsApp</a>
              <a className="btn btn--ghost" href={emailLink} onClick={() => trackEvent('email_click', { source: 'contact_form', topic: data.topic || 'unspecified' })}>Send by email</a>
              </div>
              <Button onClick={reset} variant="ghost">Start another</Button>
            </Glass>
          ) : (
            <Glass spot={false} className="form" id="inquiry-form">
              <form onSubmit={submit} noValidate style={{ display: 'grid', gap: 24 }}>
                <div className="form__kind" role="group" aria-label="Type of inquiry">
                  <button type="button" aria-pressed={!business} onClick={() => setData((d) => ({ ...d, kind: 'project' }))}>Project inquiry</button>
                  <button type="button" aria-pressed={business} onClick={() => setData((d) => ({ ...d, kind: 'business' }))}>Business inquiry</button>
                </div>
                <div className="form__grid">
                  <div className="field">
                    <label htmlFor="f-name">Your name</label>
                    <input id="f-name" value={data.name} onChange={set('name')} autoComplete="name" placeholder="Full name" aria-invalid={err(!data.name.trim())} aria-describedby={nameError ? 'f-name-error' : undefined} />
                    {nameError && <span className="field__error" id="f-name-error">{nameError}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="f-email">Email</label>
                    <input id="f-email" type="email" value={data.email} onChange={set('email')} autoComplete="email" placeholder="name@example.com" aria-invalid={err(!/^\S+@\S+\.\S+$/.test(data.email))} aria-describedby={emailError ? 'f-email-error' : undefined} />
                    {emailError && <span className="field__error" id="f-email-error">{emailError}</span>}
                  </div>
                  <div className="field field--full"><label htmlFor="f-org">Organisation (optional)</label><input id="f-org" value={data.organisation} onChange={set('organisation')} autoComplete="organization" placeholder="Company or project name" /></div>
                  <div className="field field--full">
                    <fieldset>
                      <legend>{business ? 'What is this about?' : 'What do you need?'}</legend>
                      <div className="chips">
                        {(business ? bizOptions.map((b) => b.topic) : topics).map((t) => (
                          <button key={t} type="button" aria-pressed={data.topic === t} onClick={() => setData((d) => ({ ...d, topic: d.topic === t ? '' : t }))}>{t}</button>
                        ))}
                      </div>
                    </fieldset>
                  </div>
                  <div className="field field--full">
                    <label htmlFor="f-msg">{business ? 'Tell us what you have in mind' : 'The problem you want solved'}</label>
                    <textarea id="f-msg" value={data.message} onChange={set('message')} placeholder="A few sentences is plenty." aria-invalid={err(data.message.trim().length < 10)} aria-describedby={messageError ? 'f-msg-error' : undefined} />
                    {messageError && <span className="field__error" id="f-msg-error">{messageError}</span>}
                  </div>
                </div>
                {errors.length > 0 && (
                  <div className="form__errors" role="alert"><strong>Fix these to continue:</strong><ul>{errors.map((m) => <li key={m}>{m}</li>)}</ul></div>
                )}
                <div className="form__foot">
                  <Button type="submit">Prepare message</Button>
                  <small>Your message will open in WhatsApp or email. You can also contact inventraltech@gmail.com or WhatsApp 0754787040 directly.</small>
                </div>
              </form>
            </Glass>
          )}
        </div>
      </section>
    </>
  )
}
