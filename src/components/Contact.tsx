import { useState } from 'react'
import { COMPANY, CONTACT, REQUEST_DETAILS } from '../content'

const EMPTY = { name: '', email: '', company: '', port: '', message: '', website: '' }

type Status = { state: 'idle' | 'sending' | 'sent' } | { state: 'failed'; reason: string }

const Contact = () => {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState<Status>({ state: 'idle' })

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [event.target.name]: event.target.value })

  // Sent by the service in workers/quote-form.
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (status.state === 'sending') return
    setStatus({ state: 'sending' })
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const result = await response.json().catch(() => ({}))
      if (response.ok && result.ok) {
        setStatus({ state: 'sent' })
        setForm(EMPTY)
      } else {
        setStatus({ state: 'failed', reason: result.error ?? 'The request could not be sent.' })
      }
    } catch {
      setStatus({ state: 'failed', reason: 'The request could not be sent. Check your internet connection.' })
    }
  }

  // Same request as an email, offered if sending fails.
  const mailto = () => {
    const details = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.company && `Company: ${form.company}`,
      form.port && `Destination: ${form.port}`,
    ].filter(Boolean)
    const subject = encodeURIComponent(`Quote request from ${form.company || form.name}`)
    const body = encodeURIComponent([...details, '', form.message].join('\n').replace(/\r?\n/g, '\r\n'))
    return `mailto:${CONTACT.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="bg-mist py-16 sm:py-24">
      <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[5fr_7fr]">
        <div>
          <h2 className="section-title">Request a quote</h2>
          <p className="mt-4 text-slate">We can quote faster if you include:</p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate marker:text-brand">
            {REQUEST_DETAILS.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>

          <dl className="mt-10 space-y-5">
            <div>
              <dt className="font-semibold">Email</dt>
              <dd>
                <a href={`mailto:${CONTACT.email}`} className="text-link">
                  {CONTACT.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Phone</dt>
              <dd>
                <a href={CONTACT.phoneHref} className="text-link">
                  {CONTACT.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Address</dt>
              <dd className="text-slate">
                {COMPANY}
                {CONTACT.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Office hours</dt>
              <dd className="text-slate">
                {CONTACT.hours.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        <form onSubmit={handleSubmit} className="self-start border border-line bg-white p-6 sm:p-9">
          <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
            <label htmlFor="name" className="font-medium">
              Your name
              <input id="name" name="name" autoComplete="name" required value={form.name} onChange={handleChange} className="field" />
            </label>
            <label htmlFor="email" className="font-medium">
              Email address
              <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={handleChange} className="field" />
            </label>
            <label htmlFor="company" className="font-medium">
              Company <span className="font-normal text-slate">(optional)</span>
              <input id="company" name="company" autoComplete="organization" value={form.company} onChange={handleChange} className="field" />
            </label>
            <label htmlFor="port" className="font-medium">
              Destination port <span className="font-normal text-slate">(optional)</span>
              <input id="port" name="port" value={form.port} onChange={handleChange} className="field" />
            </label>
            <label htmlFor="message" className="font-medium sm:col-span-2">
              What do you need?
              <textarea
                id="message"
                name="message"
                required
                rows={7}
                value={form.message}
                onChange={handleChange}
                placeholder="Products, specifications and quantities"
                className="field"
              />
            </label>
          </div>
          {/* Hidden from people; bots that fill it in are ignored. */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Leave this empty</label>
            <input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleChange} />
          </div>
          <button type="submit" disabled={status.state === 'sending'} className="btn mt-6 w-full disabled:opacity-60 sm:w-auto">
            {status.state === 'sending' ? 'Sending…' : 'Send request'}
          </button>
          <div className="mt-4 text-base" role="status">
            {status.state === 'sent' && (
              <p className="border-l-4 border-cargo-doors bg-mist px-4 py-3 font-medium">
                Your request was sent. We will reply to your email address.
              </p>
            )}
            {status.state === 'failed' && (
              <p className="border-l-4 border-cargo-tiles bg-mist px-4 py-3">
                <span className="font-medium">{status.reason}</span> What you typed is still here. You can try again or{' '}
                <a href={mailto()} className="text-link">
                  send it as an email
                </a>
                .
              </p>
            )}
          </div>
          <p className="mt-4 text-base text-slate">
            To send photos or drawings, email them to{' '}
            <a href={`mailto:${CONTACT.email}`} className="text-link">
              {CONTACT.email}
            </a>
            .
          </p>
        </form>
      </div>
    </section>
  )
}

export default Contact
