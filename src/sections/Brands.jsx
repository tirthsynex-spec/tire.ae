import { ArrowUpRight } from 'lucide-react'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import { allBrands } from '../data/brands'
import { site } from '../config/site'

function Wordmark({ name }) {
  return (
    <span className="font-display text-2xl font-bold tracking-wide whitespace-nowrap text-brand-800/70 uppercase transition-colors hover:text-brand-800 sm:text-3xl">
      {name}
    </span>
  )
}

export default function Brands() {
  const half = Math.ceil(allBrands.length / 2)
  const rows = [allBrands.slice(0, half), allBrands.slice(half)]

  return (
    <section id="brands" className="overflow-hidden bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Tyre Brands"
          title="Leading brands for every budget"
          description="A selection of the tyre brands sold by Tire.ae. Availability of sizes and patterns varies – ask us to check stock for your car."
        />
      </Container>

      {/* Scrolling wordmark rows (text only – no manufacturer logos used) */}
      <div className="relative mt-14 space-y-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        {rows.map((row, r) => (
          <div key={r} className="flex overflow-hidden">
            <div
              className="animate-marquee flex shrink-0 items-center gap-5 pr-5 hover:[animation-play-state:paused]"
              style={r === 1 ? { animationDirection: 'reverse', animationDuration: '46s' } : undefined}
            >
              {[...row, ...row].map((name, i) => (
                <div
                  key={`${name}-${i}`}
                  aria-hidden={i >= row.length ? 'true' : undefined}
                  className="flex h-20 min-w-[180px] items-center justify-center rounded-2xl border border-slate-200 bg-surface px-8"
                >
                  <Wordmark name={name} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Container>
        <Reveal className="mt-12 flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-6">
          <p className="text-muted">Looking for a specific size or pattern?</p>
          <a
            href={site.links.shopTyres}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-accent-600 hover:text-accent-700"
          >
            Search all tyres on tire.ae
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </Reveal>
      </Container>
    </section>
  )
}
