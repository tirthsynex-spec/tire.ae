import { useEffect, useState } from 'react'
import { Phone, CalendarCheck } from 'lucide-react'
import { WhatsAppIcon } from '../ui/BrandIcons'
import { site, whatsappLink } from '../../config/site'

/** Sticky contact bar for phones – appears after scrolling past the hero. */
export default function MobileActionBar() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const item = 'flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-xs font-semibold'

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_-12px_rgba(3,3,102,0.25)] backdrop-blur-md transition-transform duration-300 md:hidden ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <nav aria-label="Quick contact" className="flex">
        <a href={site.contact.phoneHref} className={`${item} text-brand-800`}>
          <Phone className="size-5" aria-hidden="true" />
          Call
        </a>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${item} text-whatsapp-dark`}>
          <WhatsAppIcon className="size-5" aria-hidden="true" />
          WhatsApp
        </a>
        <a href="#booking" className={`${item} m-1.5 rounded-xl bg-accent-500 text-white`}>
          <CalendarCheck className="size-5" aria-hidden="true" />
          Book Now
        </a>
      </nav>
    </div>
  )
}
