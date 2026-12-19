import { COMPANY, CONTACT, NAV } from '../content'

const Footer = () => (
  <footer className="bg-ink py-12 text-white/80">
    <div className="wrap">
      <div className="grid gap-x-12 gap-y-8 sm:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="font-display text-xl font-semibold text-white">{COMPANY}</p>
          <address className="mt-3 not-italic">
            {CONTACT.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        </div>
        <ul className="space-y-1.5">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="hover:text-white hover:underline">
                {item.name}
              </a>
            </li>
          ))}
        </ul>
        <ul className="space-y-1.5">
          <li>
            <a href={`mailto:${CONTACT.email}`} className="hover:text-white hover:underline">
              {CONTACT.email}
            </a>
          </li>
          <li>
            <a href={CONTACT.phoneHref} className="hover:text-white hover:underline">
              {CONTACT.phone}
            </a>
          </li>
          <li>
            <a href="https://indeer.org" className="hover:text-white hover:underline">
              indeer.org
            </a>
          </li>
        </ul>
      </div>
      <div className="mt-10 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-white/20 pt-6 text-base">
        <p>
          &copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> {COMPANY} All rights reserved.
        </p>
        <p>
          Website Designer:{' '}
          <a href="https://monocell.studio/" className="underline underline-offset-2 hover:text-white">
            Monocell Canada
          </a>
        </p>
      </div>
    </div>
  </footer>
)

export default Footer
