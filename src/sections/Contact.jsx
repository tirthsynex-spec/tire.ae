import { Phone, Mail, MapPin, Clock, Navigation, ArrowUpRight } from 'lucide-react'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import { WhatsAppIcon } from '../components/ui/BrandIcons'
import { site, whatsappLink, fullAddress } from '../config/site'

function ContactCard({ icon: Icon, label, children, href, accent = 'bg-brand-50 text-brand-800' }) {
  const Wrapper = href ? 'a' : 'div'
  const external = href && /^https?:/.test(href)
  return (
    <Wrapper
      {...(href ? { href, ...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {}) } : {})}
      className={`group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition ${
        href ? 'hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-900/5' : ''
      }`}
    >
      <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${accent}`}>
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-semibold tracking-wider text-muted uppercase">{label}</span>
        <span className="mt-1 block font-semibold break-words text-ink">{children}</span>
      </span>
      {href && (
        <ArrowUpRight className="size-5 shrink-0 text-slate-300 transition group-hover:text-accent-500" aria-hidden="true" />
      )}
    </Wrapper>
  )
}

export default function Contact() {
  const { map, hours, address, contact } = site

  return (
    <section id="contact" className="bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Contact & Location"
          title="Visit us in Umm Ramool"
          description="Call, WhatsApp or drop by the branch. Use the map below for directions."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          <Reveal className="space-y-4 lg:col-span-2">
            <ContactCard icon={Phone} label="Call us (toll-free)" href={contact.phoneHref}>
              {contact.phoneDisplay}
            </ContactCard>
            <ContactCard icon={WhatsAppIcon} label="WhatsApp" href={whatsappLink()} accent="bg-whatsapp/10 text-whatsapp-dark">
              Chat with us on WhatsApp
            </ContactCard>
            <ContactCard icon={Mail} label="Email" href={`mailto:${contact.email}`}>
              {contact.email}
            </ContactCard>
            <ContactCard icon={MapPin} label="Location" href={map.googlePlace} accent="bg-accent-50 text-accent-600">
              {site.branchName}
              <span className="block font-normal text-muted">
                {fullAddress()}, {address.country === 'United Arab Emirates' ? 'UAE' : address.country}
                {address.landmark && ` · ${address.landmark}`}
              </span>
            </ContactCard>
            <ContactCard icon={Clock} label="Opening hours">
              {hours.daily ? `Every day · ${hours.daily}` : hours.summary}
              <span className="block font-normal text-muted">
                {hours.notice ?? (hours.daily ? 'Holiday hours may vary.' : `Call ${contact.phoneDisplay} for today’s timings.`)}
              </span>
            </ContactCard>
          </Reveal>

          <Reveal delay={120} className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-brand-900/5 lg:col-span-3">
            <div className="relative min-h-[340px] flex-1 bg-slate-100 sm:min-h-[420px]">
              <iframe
                title="Map showing Tire.ae Umm Ramool"
                src={map.embedUrl}
                className="absolute inset-0 size-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="flex flex-col gap-3 border-t border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted">
                <span className="font-semibold text-ink">Tire.ae – Umm Ramool</span> · Map pin {map.lat.toFixed(4)}, {map.lng.toFixed(4)}
              </p>
              <div className="flex gap-2">
                <Button href={map.googleDirections} size="sm" icon={Navigation}>
                  Google Maps
                </Button>
                <Button href={map.waze} size="sm" variant="outline">
                  Waze
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
