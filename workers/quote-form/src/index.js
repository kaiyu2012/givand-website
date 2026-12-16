// Receives the "Request a quote" form (POST givand.com/api/quote) and emails it.

const FROM = { email: 'quotes@indeer.org', name: 'Givand website' }
const ORIGINS = ['https://givand.com', 'https://www.givand.com']
const MAX_BODY = 20_000

const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

// One line of plain text: no line breaks or control characters, so it is safe in a subject.
const line = (value, max) =>
  // eslint-disable-next-line no-control-regex
  typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max) : ''

export default {
  async fetch(request, env) {
    if (request.method !== 'POST') return reply(405, { error: 'Use the form on givand.com.' })
    if (!ORIGINS.includes(request.headers.get('Origin'))) return reply(403, { error: 'Use the form on givand.com.' })

    const { success } = await env.LIMITER.limit({ key: request.headers.get('CF-Connecting-IP') ?? 'unknown' })
    if (!success) return reply(429, { error: 'Too many requests. Please wait a minute and try again.' })

    let data
    try {
      const body = await request.text()
      if (body.length > MAX_BODY) return reply(413, { error: 'The message is too long.' })
      data = JSON.parse(body)
    } catch {
      return reply(400, { error: 'The request could not be read.' })
    }
    if (typeof data !== 'object' || data === null) return reply(400, { error: 'The request could not be read.' })

    // Hidden field that people never see. Only bots fill it in, so drop those quietly.
    if (data.website) return reply(200, { ok: true })

    const name = line(data.name, 120)
    const email = line(data.email, 200)
    const company = line(data.company, 160)
    const port = line(data.port, 160)
    const message = typeof data.message === 'string' ? data.message.trim().slice(0, 10_000) : ''

    if (!name || !message) return reply(400, { error: 'Please fill in your name and what you need.' })
    if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email)) {
      return reply(400, { error: 'Please check your email address.' })
    }

    const text = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company || '-'}`,
      `Destination: ${port || '-'}`,
      '',
      message,
      '',
      '--',
      'Sent from the quote form on givand.com. Reply to this email to answer the customer.',
    ].join('\n')

    const recipients = (env.QUOTE_TO ?? '').split(',').map((address) => address.trim()).filter(Boolean)
    const results = await Promise.allSettled(
      recipients.map((to) =>
        env.EMAIL.send({ to, from: FROM, replyTo: email, subject: `Quote request from ${company || name}`, text }),
      ),
    )
    for (const result of results) {
      if (result.status === 'rejected') {
        console.error(JSON.stringify({ event: 'send_failed', code: result.reason?.code, message: result.reason?.message }))
      }
    }
    // Tell the visitor it was sent only if at least one copy was accepted.
    if (!results.some((result) => result.status === 'fulfilled')) {
      return reply(502, { error: 'The request could not be sent.' })
    }
    return reply(200, { ok: true })
  },
}
