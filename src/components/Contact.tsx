import { useState } from 'react'
import { COMPANY, CONTACT, REQUEST_DETAILS } from '../content'

const EMPTY = { name: '', email: '', company: '', port: '', message: '' }

const Contact = () => {
  const [form, setForm] = useState(EMPTY)
  const [isOpened, setIsOpened] = useState(false)

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [event.target.name]: event.target.value })

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const details = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.company && `Company: ${form.company}`,
      form.port && `Destination: ${form.port}`,
    ].filter(Boolean)
    const body = encodeURIComponent([...details, '', form.message].join('\n').replace(/\r?\n/g, '\r\n'))
    const subject = encodeURIComponent(`Quote request from ${form.company || form.name}`)
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`
    setIsOpened(true)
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
          <button type="submit" className="btn mt-6 w-full sm:w-auto">
            Open as an email
          </button>
          <p className="mt-4 text-base text-slate" role="status">
            {isOpened
              ? `Your email app should now show the request. Press send there. If nothing opened, write to ${CONTACT.email}.`
              : 'This opens your email app with the request filled in, so you can attach photos or drawings before you send it.'}
          </p>
        </form>
      </div>
    </section>
  )
}

export default Contact
