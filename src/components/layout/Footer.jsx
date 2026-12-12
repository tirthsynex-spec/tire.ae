import { Phone, Mail, MapPin, ArrowUp, CalendarCheck } from 'lucide-react'
import Container from '../ui/Container'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import { WhatsAppIcon, socialIcons } from '../ui/BrandIcons'
import { navLinks } from './Navbar'
import { services } from '../../data/services'
import { site, whatsappLink, fullAddress } from '../../config/site'

export default function Footer({ onBook }) {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-brand-950 pb-20 text-brand-100/75 md:pb-0">
      <div className="tread-pattern absolute inset-0" aria-hidden="true" />

      {/* CTA band */}
      <Container className="relative">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 py-12 md:flex-row md:items-center">
          <div>
            <p className="font-display text-3xl font-bold text-white uppercase sm:text-4xl">Ready when you are.</p>
            <p className="mt-1">Book your tyres or car service at Tire.ae Umm Ramool today.</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button href="#booking" icon={CalendarCheck}>
              Book Now
            </Button>
            <Button href={whatsappLink()} variant="whatsapp" icon={WhatsAppIcon}>
              WhatsApp
            </Button>
          </div>
        </div>
      </Container>

      <Container className="relative grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo onDark />
          <p className="mt-5 max-w-sm leading-relaxed">
            Tyre sales and fitting, wheel alignment and full car servicing in Umm Ramool, Dubai – at our workshop or at
            your doorstep.
          </p>
          <div className="mt-6 flex gap-2">
            {site.social.map(({ name, href }) => {
              const Icon = socialIcons[name]
              return (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Tire.ae on ${name}`}
                  className="grid size-10 place-items-center rounded-full border border-white/15 text-white transition hover:border-accent-500 hover:bg-accent-500"
                >
                  <Icon className="size-[18px]" aria-hidden="true" />
                </a>
              )
            })}
          </div>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h3 className="font-display text-lg font-bold tracking-wider text-white uppercase">Explore</h3>
          <ul className="mt-4 space-y-2.5">
            {[...navLinks, { label: 'Book Now', href: '#booking' }].map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition hover:text-accent-400">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h3 className="font-display text-lg font-bold tracking-wider text-white uppercase">Services</h3>
          <ul className="mt-4 grid gap-2.5">
            {services.slice(0, 7).map((s) => (
              <li key={s.id}>
                <button type="button" onClick={() => onBook(s.id)} className="text-left transition hover:text-accent-400">
                  {s.title}
                </button>
              </li>
            ))}
            <li>
              <a href="#services" className="font-semibold text-white transition hover:text-accent-400">
                All services →
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-display text-lg font-bold tracking-wider text-white uppercase">Contact</h3>
          <ul className="mt-4 space-y-3.5">
            <li>
              <a href={site.contact.phoneHref} className="flex items-center gap-3 transition hover:text-accent-400">
                <Phone className="size-4 shrink-0 text-accent-500" aria-hidden="true" />
                {site.contact.phoneDisplay} (toll-free)
              </a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition hover:text-accent-400">
                <WhatsAppIcon className="size-4 shrink-0 text-accent-500" aria-hidden="true" />
                WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${site.contact.email}`} className="flex items-center gap-3 transition hover:text-accent-400">
                <Mail className="size-4 shrink-0 text-accent-500" aria-hidden="true" />
                {site.contact.email}
              </a>
            </li>
            <li>
              <a href={site.map.googlePlace} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 transition hover:text-accent-400">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent-500" aria-hidden="true" />
                {fullAddress()}, UAE
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <Container className="relative">
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-sm sm:flex-row">
          <p className="text-center sm:text-left">
            © {year} {site.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a href={site.links.mainSite} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
              tire.ae
            </a>
            <a href="#home" className="inline-flex items-center gap-1.5 transition hover:text-white">
              Back to top <ArrowUp className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
