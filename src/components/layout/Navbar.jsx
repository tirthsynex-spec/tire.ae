import { useEffect, useState } from 'react'
import { Menu, X, Phone, CalendarCheck } from 'lucide-react'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import Container from '../ui/Container'
import { WhatsAppIcon } from '../ui/BrandIcons'
import { site, whatsappLink } from '../../config/site'

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the section currently in view.
  useEffect(() => {
    const ids = [...navLinks.map((l) => l.href.slice(1)), 'booking']
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  // Lock body scroll while the mobile menu is open; close on Escape.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'bg-white/95 shadow-[0_8px_30px_-12px_rgba(3,3,102,0.25)] backdrop-blur-md' : 'bg-white/90 backdrop-blur-sm'
      }`}
    >
      <Container className="flex h-[72px] items-center justify-between gap-4">
        <a href="#home" aria-label="Tire.ae Umm Ramool – back to top" onClick={close}>
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                    active === link.href ? 'text-brand-800' : 'text-muted hover:text-brand-800'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-accent-500 transition-transform duration-300 ${
                      active === link.href ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={site.contact.phoneHref}
            className="flex items-center gap-2 text-[15px] font-semibold text-brand-800 hover:text-accent-600"
          >
            <span className="grid size-9 place-items-center rounded-full bg-brand-50">
              <Phone className="size-4" aria-hidden="true" />
            </span>
            {site.contact.phoneDisplay}
          </a>
          <Button href="#booking" icon={CalendarCheck}>
            Book Now
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <span className="hidden sm:block">
            <Button href="#booking" size="sm">
              Book Now
            </Button>
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-11 place-items-center rounded-full text-brand-800 transition hover:bg-brand-50"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-slate-100 bg-white transition-[max-height,opacity] duration-300 lg:hidden ${
          open ? 'max-h-[calc(100dvh-72px)] opacity-100' : 'pointer-events-none max-h-0 opacity-0'
        }`}
      >
        <Container className="flex max-h-[calc(100dvh-72px)] flex-col gap-1 overflow-y-auto py-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={close}
              className={`rounded-xl px-4 py-3.5 text-lg font-semibold ${
                active === link.href ? 'bg-brand-50 text-brand-800' : 'text-ink hover:bg-surface'
              }`}
            >
              {link.label}
            </a>
          ))}
          <div className="mt-3 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-3">
            <Button href="#booking" onClick={close} icon={CalendarCheck} size="lg">
              Book Now
            </Button>
            <Button href={site.contact.phoneHref} variant="secondary" icon={Phone} size="lg">
              Call {site.contact.phoneDisplay}
            </Button>
            <Button href={whatsappLink()} variant="whatsapp" icon={WhatsAppIcon} size="lg">
              WhatsApp
            </Button>
          </div>
        </Container>
      </div>
    </header>
  )
}
