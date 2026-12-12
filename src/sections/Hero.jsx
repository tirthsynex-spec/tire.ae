import { CalendarCheck, Phone, BadgePercent, CalendarDays, CreditCard, Truck, ShoppingCart } from 'lucide-react'
import Button from '../components/ui/Button'
import Container from '../components/ui/Container'
import { WhatsAppIcon } from '../components/ui/BrandIcons'
import { site, whatsappLink, hoursLabel } from '../config/site'
import { images } from '../config/images'

const trustItems = [
  { icon: CalendarDays, label: hoursLabel() },
  { icon: Truck, label: 'Mobile tyre fitting' },
  { icon: CreditCard, label: 'Tabby – 4 interest-free payments' },
]

export default function Hero() {
  const discount = site.branchDiscount

  return (
    <section id="home" className="relative isolate overflow-hidden bg-brand-950 pt-[72px] text-white">
      {/* Background image */}
      <img
        src={images.hero.src}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover object-[65%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950 via-brand-950/75 to-brand-950/10 max-lg:via-brand-950/85 max-lg:to-brand-950/60" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-950/90 via-transparent to-transparent" />
      <div className="tread-pattern absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="absolute -top-40 -left-40 -z-10 size-[520px] rounded-full bg-accent-500/20 blur-[120px]"
        aria-hidden="true"
      />

      <Container className="relative grid min-h-[calc(100svh-72px)] items-center gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          {discount.enabled && (
            <a
              href="#why-us"
              className="animate-float mb-7 inline-flex items-center gap-2 rounded-full border border-accent-400/40 bg-accent-500/15 py-1.5 pr-4 pl-1.5 text-sm font-medium text-white backdrop-blur transition hover:bg-accent-500/25"
            >
              <span className="flex items-center gap-1 rounded-full bg-accent-500 px-2.5 py-1 text-xs font-bold tracking-wide whitespace-nowrap uppercase">
                <BadgePercent className="size-3.5" aria-hidden="true" />
                {discount.short}
              </span>
              <span className="whitespace-nowrap">
                <span className="hidden sm:inline">when you choose </span>
                <span className="sm:hidden">at </span>
                Umm Ramool
              </span>
            </a>
          )}

          <h1 className="font-display text-[2.9rem] leading-[0.95] font-extrabold tracking-tight uppercase sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
            Tyres, Alignment
            <br />& Car Service in{' '}
            <span className="relative inline-block text-accent-500">
              Umm Ramool
              <svg
                className="absolute -bottom-2 left-0 w-full text-accent-500/60"
                viewBox="0 0 300 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M2 9c60-6 180-8 296-3" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-brand-100/85 sm:text-xl">
            All major tyre brands at Tire.ae prices, fitted at our Umm Ramool workshop or at your doorstep – plus
            alignment, oil change, batteries, brakes and full car servicing under one roof.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="#booking" size="lg" icon={CalendarCheck}>
              Book a Service
            </Button>
            <Button href={whatsappLink('Hello Tire.ae Umm Ramool, I would like to enquire about')} variant="whatsapp" size="lg" icon={WhatsAppIcon}>
              WhatsApp Us
            </Button>
            <Button href={site.contact.phoneHref} variant="ghostLight" size="lg" icon={Phone}>
              Call {site.contact.phoneDisplay}
            </Button>
          </div>

          <a
            href={site.links.shopTyres}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-100/80 underline-offset-4 hover:text-white hover:underline"
          >
            <ShoppingCart className="size-4" aria-hidden="true" />
            Prefer to shop online? Browse tyres on tire.ae and choose Umm Ramool for fitting
          </a>
        </div>

        {/* Trust panel */}
        <div className="lg:col-span-5 lg:justify-self-end">
          <div className="rounded-3xl border border-white/15 bg-white/[0.07] p-6 shadow-2xl backdrop-blur-xl sm:p-7 lg:max-w-sm">
            <p className="text-xs font-semibold tracking-[0.18em] text-accent-400 uppercase">Why drivers visit us</p>
            <ul className="mt-5 space-y-4">
              {trustItems.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-accent-400">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-medium">{label}</span>
                </li>
              ))}
              <li className="flex items-center gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 font-display text-lg font-bold text-accent-400">
                  20+
                </span>
                <span className="font-medium">International & value tyre brands</span>
              </li>
            </ul>
            <div className="mt-6 border-t border-white/10 pt-5 text-sm text-brand-100/70">
              Toll-free:{' '}
              <a href={site.contact.phoneHref} className="font-semibold text-white hover:text-accent-400">
                {site.contact.phoneDisplay}
              </a>{' '}
              · {site.address.area}, {site.address.city}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
