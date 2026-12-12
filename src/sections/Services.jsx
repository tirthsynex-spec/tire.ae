import { ArrowUpRight, Phone } from 'lucide-react'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import { services } from '../data/services'
import { site } from '../config/site'

function ServiceCard({ service, onBook, index }) {
  const Icon = service.icon
  return (
    <Reveal
      delay={(index % 3) * 80}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-2xl hover:shadow-brand-900/15"
    >
      <span
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-accent-500 to-accent-400 transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />
      <div className="flex items-start justify-between">
        <span className="grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-800 transition-colors duration-300 group-hover:bg-brand-800 group-hover:text-white">
          <Icon className="size-7" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <span className="font-display text-4xl font-bold text-slate-100 transition-colors group-hover:text-accent-100">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-brand-800 uppercase">{service.title}</h3>
      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{service.description}</p>
      <button
        type="button"
        onClick={() => onBook(service.id)}
        className="mt-6 inline-flex w-fit items-center gap-1.5 text-[15px] font-semibold text-accent-600 transition-colors hover:text-accent-700"
      >
        Book this service
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </button>
    </Reveal>
  )
}

export default function Services({ onBook }) {
  return (
    <section id="services" className="relative bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Our Services"
          title="Everything your car needs, in one stop"
          description="From a new set of tyres to a full service, these are the services available at Tire.ae Umm Ramool."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} onBook={onBook} />
          ))}

          {/* CTA tile completes the grid */}
          <Reveal
            delay={160}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-brand-800 p-7 text-white"
          >
            <div className="tread-pattern absolute inset-0" aria-hidden="true" />
            <div className="absolute -right-16 -bottom-16 size-56 rounded-full bg-accent-500/30 blur-3xl" aria-hidden="true" />
            <div className="relative">
              <h3 className="font-display text-3xl font-bold uppercase">Not sure what you need?</h3>
              <p className="mt-3 text-brand-100/80">
                Tell us the symptoms or your tyre size and our team will advise you on the right service.
              </p>
            </div>
            <div className="relative mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Button onClick={() => onBook('other')}>Request a Check</Button>
              <Button href={site.contact.phoneHref} variant="ghostLight" icon={Phone}>
                {site.contact.phoneDisplay}
              </Button>
            </div>
          </Reveal>
        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center text-sm text-muted">
          Prices depend on your vehicle and the tyres or parts required. Call {site.contact.phoneDisplay} or send a
          booking request for a quote.
        </p>
      </Container>
    </section>
  )
}
