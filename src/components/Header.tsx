import { useState } from 'react'
import { NAV } from '../content'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#home" className="flex items-center gap-3" aria-label="Givand home">
          <img src="/logo-icon.svg?v=2" alt="" width={32} height={48} />
          <span className="leading-none">
            <span className="block font-display text-2xl font-bold tracking-wide">GIVAND</span>
            <span className="mt-1 block text-sm text-slate">Import &amp; Export</span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="font-medium hover:text-brand">
              {item.name}
            </a>
          ))}
          <a href="#contact" className="btn !px-5 !py-2.5">
            Request a quote
          </a>
        </nav>

        <button
          type="button"
          className="rounded border border-line px-4 py-2 font-semibold md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      <nav id="mobile-menu" aria-label="Main" hidden={!isOpen} className="border-t border-line md:!hidden">
        <div className="wrap flex flex-col py-3">
          {[...NAV, { name: 'Request a quote', href: '#contact' }].map((item) => (
            <a key={item.href} href={item.href} className="py-3 font-medium" onClick={() => setIsOpen(false)}>
              {item.name}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default Header
