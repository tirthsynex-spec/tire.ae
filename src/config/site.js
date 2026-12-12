/**
 * SITE CONFIGURATION – single source of truth for business details.
 * ------------------------------------------------------------------
 * Everything here comes from the Phase 1 research file. Values marked
 * "TO CONFIRM" must be checked with the branch owner before launch.
 * Set a value to null to hide it from the website.
 */

const COORDS = { lat: 25.2310259, lng: 55.355523 } // Official map pin from tire.ae store locator
const GOOGLE_PLACE_ID = 'ChIJqXUlD1tfXz4RKOUz5eDNlF0' // From the Google/Waze listing in the research

export const site = {
  brand: 'Tire.ae',
  branchName: 'Tire.ae – Umm Ramool',
  branchLabel: 'Umm Ramool Branch',
  tagline: 'Tyres, Alignment & Car Service in Umm Ramool',

  logo: {
    src: '/brand/tireae-logo.webp',
    fallback: '/brand/tireae-logo.png',
    alt: 'Tire.ae',
  },

  contact: {
    // Main toll-free number (verified).
    phoneDisplay: '800 145',
    phoneHref: 'tel:800145',

    // Site-wide tire.ae WhatsApp number (chosen by the client).
    // The Umm Ramool branch page's own button uses 971544743924 instead.
    whatsappNumber: '971800145',

    email: 'info@tire.ae',
  },

  address: {
    // The official site lists the address only as "Umm Ramool, Dubai".
    // TO CONFIRM: street / plot (Marrakech St is plausible but unverified).
    street: null,
    area: 'Umm Ramool',
    city: 'Dubai',
    country: 'United Arab Emirates',
    // TO CONFIRM: short landmark note, e.g. "near Dubai Festival City".
    landmark: null,
  },

  hours: {
    // Every source agrees the branch opens 7 days a week.
    summary: 'Open 7 days a week',
    // Confirmed by the client: 8 AM – 10 PM every day.
    daily: '8:00 AM – 10:00 PM',
    // Optional notice (Ramadan / public holiday hours). null = hidden.
    notice: null,
  },

  map: {
    ...COORDS,
    placeId: GOOGLE_PLACE_ID,
    embedUrl: `https://maps.google.com/maps?q=${COORDS.lat},${COORDS.lng}&z=16&output=embed`,
    googleDirections: `https://www.google.com/maps/dir/?api=1&destination=${COORDS.lat},${COORDS.lng}`,
    googlePlace: `https://www.google.com/maps/search/?api=1&query=Tire.ae%20Umm%20Ramool&query_place_id=${GOOGLE_PLACE_ID}`,
    waze: `https://waze.com/ul?ll=${COORDS.lat},${COORDS.lng}&navigate=yes`,
  },

  reviews: {
    // Branch "write a review" link used on tire.ae.
    writeReviewUrl: 'https://g.page/r/CSjlM-XgzZRdEAI/review',
    readReviewsUrl: `https://www.google.com/maps/search/?api=1&query=Tire.ae%20Umm%20Ramool&query_place_id=${GOOGLE_PLACE_ID}`,
  },

  links: {
    shopTyres: 'https://www.tire.ae/en/tyres',
    branchPage: 'https://www.tire.ae/en/locations/tire-uae-umm-ramool',
    mainSite: 'https://www.tire.ae/en',
  },

  // Official social accounts listed in the research.
  // TikTok and X/Twitter omitted: handles conflict or could not be found.
  social: [
    { name: 'Instagram', href: 'https://www.instagram.com/tire.ae/' },
    { name: 'Facebook', href: 'https://www.facebook.com/tire.ae/' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/tire-ae' },
  ],

  /**
   * Extra branch discount – verified on the Umm Ramool branch page.
   * TO CONFIRM it is still running. Set enabled: false to hide it everywhere.
   */
  branchDiscount: {
    enabled: true,
    percent: '5%',
    short: 'Extra 5% off',
    headline: 'Extra 5% off when you choose Umm Ramool',
    detail:
      'Visit the Umm Ramool branch, or select it as your fitting location when you order online at tire.ae, to get an extra 5% discount.',
  },

  /**
   * Booking slots shown in the form (24h clock): 8 AM to 9 PM, so the
   * last appointment starts an hour before the 10 PM closing time.
   */
  booking: {
    firstSlotHour: 8,
    lastSlotHour: 21,
    maxDaysAhead: 60,
  },

  legalName: 'Tire.ae / Sungate Tyres Trading LLC',
}

export const whatsappLink = (message = '') =>
  `https://wa.me/${site.contact.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`

/** e.g. "Open daily, 8:00 AM – 10:00 PM", or the 7-day summary if hours are unset. */
export const hoursLabel = () =>
  site.hours.daily ? `Open daily, ${site.hours.daily}` : site.hours.summary

export const fullAddress = () =>
  [site.address.street, site.address.area, site.address.city].filter(Boolean).join(', ')
