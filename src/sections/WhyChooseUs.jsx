import { BadgePercent, Layers, Truck, Wallet, ShieldCheck, CalendarDays } from 'lucide-react'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import { site } from '../config/site'
import { images } from '../config/images'

// Only differentiators verified in the Phase 1 research.
const reasons = [
  {
    icon: Layers,
    title: 'Wide tyre brand choice',
    text: 'More than 20 tyre brands, from Michelin, Bridgestone and Pirelli to value options, so there is a tyre for every car and budget.',
  },
  {
    icon: Truck,
    title: 'Mobile tyre fitting',
    text: 'Can’t get to the workshop? Our mobile service can fit your tyres at home or at the office. Timing depends on your location.',
  },
  {
    icon: Wallet,
    title: 'Flexible payment',
    text: 'Pay by credit or debit card or cash, or split your purchase into 4 interest-free payments with Tabby.',
  },
  {
    icon: ShieldCheck,
    title: 'Manufacturer tyre warranty',
    text: 'Tyres come with the manufacturer’s warranty – up to 5 years on selected premium brands. Ask us for the terms on your tyres.',
  },
  {
    icon: CalendarDays,
    title: 'Open 7 days a week',
    text: site.hours.daily
      ? `The branch is open every day, ${site.hours.daily}, so you can book around your schedule.`
      : 'The branch is open every day of the week, so you can book around your schedule.',
  },
]

export default function WhyChooseUs() {
  const discount = site.branchDiscount

  return (
    <section id="why-us" className="relative isolate overflow-hidden bg-brand-900 py-20 text-white sm:py-28">
      <img
        src={images.workshop.src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 -z-20 size-full object-cover opacity-15"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-900 via-brand-900/95 to-brand-950" />
      <div className="tread-pattern absolute inset-0 -z-10" aria-hidden="true" />

      <Container>
        <SectionHeading
          light
          eyebrow="Why Choose Us"
          title="Drive with confidence"
          description="Clear reasons to choose Tire.ae Umm Ramool for your next set of tyres or car service."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {discount.enabled && (
            <Reveal className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-accent-500 to-accent-700 p-8 shadow-2xl shadow-accent-900/30 lg:row-span-2">
              <BadgePercent
                className="absolute -right-10 -bottom-10 size-56 text-white/10"
                strokeWidth={1}
                aria-hidden="true"
              />
              <div className="relative">
                <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-bold tracking-widest uppercase">
                  Branch offer
                </span>
                <p className="mt-6 font-display text-7xl leading-none font-extrabold sm:text-8xl">{discount.percent}</p>
                <h3 className="mt-2 font-display text-3xl font-bold uppercase">Extra off at Umm Ramool</h3>
                <p className="mt-4 leading-relaxed text-white/90">{discount.detail}</p>
              </div>
              <div className="relative mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Button href="#booking" variant="secondary">
                  Book at Umm Ramool
                </Button>
                <Button href={site.links.shopTyres} variant="ghostLight">
                  Shop tyres online
                </Button>
              </div>
            </Reveal>
          )}

          <div className={`grid gap-5 sm:grid-cols-2 ${discount.enabled ? 'lg:col-span-2' : 'lg:col-span-3 lg:grid-cols-3'}`}>
            {reasons.map(({ icon: Icon, title, text }, i) => (
              <Reveal
                key={title}
                delay={(i % 2) * 100}
                className={`group rounded-3xl border border-white/10 bg-white/[0.05] p-7 backdrop-blur transition hover:border-accent-400/40 hover:bg-white/[0.08] ${
                  discount.enabled && i === reasons.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <span className="grid size-12 place-items-center rounded-xl bg-accent-500/15 text-accent-400 transition group-hover:bg-accent-500 group-hover:text-white">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight uppercase">{title}</h3>
                <p className="mt-2 leading-relaxed text-brand-100/75">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
