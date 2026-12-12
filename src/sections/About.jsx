import { Check, MapPin, ArrowRight } from 'lucide-react'
import Container from '../components/ui/Container'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import { images } from '../config/images'

const highlights = [
  'Tyre sales and full car servicing under one roof',
  'Buy online at tire.ae and choose Umm Ramool for fitting',
  'Workshop service or mobile fitting at your home or office',
  'Manufacturer-backed tyre warranties on eligible brands',
]

const network = ['Al Quoz', 'Umm Ramool', 'Silicon Oasis', 'Musaffah', 'Baniyas']

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-20 sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Image collage */}
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl shadow-brand-900/20 sm:aspect-[5/4] lg:aspect-[4/5]">
            <img src={images.about.src} alt={images.about.alt} loading="lazy" className="size-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/50 to-transparent" />
          </div>
          <div className="absolute -right-3 -bottom-8 w-[46%] overflow-hidden rounded-3xl border-[6px] border-white shadow-xl sm:-right-6">
            <img
              src={images.aboutSecondary.src}
              alt={images.aboutSecondary.alt}
              loading="lazy"
              className="aspect-square size-full object-cover"
            />
          </div>
          <div className="absolute top-6 -left-3 rounded-2xl bg-white px-5 py-4 shadow-xl sm:-left-6">
            <p className="font-display text-4xl leading-none font-extrabold text-brand-800">5</p>
            <p className="mt-1 text-xs font-semibold tracking-wide text-muted uppercase">
              Tire.ae branches
              <br />
              across the UAE
            </p>
          </div>
        </Reveal>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold tracking-[0.18em] text-accent-600 uppercase">
              <span className="h-0.5 w-6 rounded-full bg-current" aria-hidden="true" />
              About Us
            </p>
            <h2 className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-brand-800 uppercase sm:text-5xl">
              More than tyres. A complete drive experience.
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Tire.ae Umm Ramool is the Umm Ramool, Dubai branch of Tire.ae – the UAE tyre retailer that sells tyres
              online and fits them at its own workshops. Here you can choose from a wide range of international tyre
              brands and have them fitted, aligned and balanced in one visit.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Beyond tyres, the branch handles oil changes, batteries, brakes and suspension, mechanical and electrical
              repairs, and minor and major service packages for popular makes. Can&apos;t come to us? Our mobile
              fitting service can come to your home or office.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <li key={item} className="flex gap-3 rounded-2xl bg-surface p-4 text-[15px] font-medium text-ink">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent-500 text-white">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={300} className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
            <Button href="#services" variant="secondary" iconRight={ArrowRight}>
              Explore Services
            </Button>
            <div className="flex items-start gap-2 text-sm text-muted">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent-500" aria-hidden="true" />
              <span>
                Part of the Tire.ae network:{' '}
                {network.map((b, i) => (
                  <span key={b} className={b === 'Umm Ramool' ? 'font-semibold text-brand-800' : ''}>
                    {b}
                    {i < network.length - 1 ? ', ' : ''}
                  </span>
                ))}
              </span>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
