# Tire.ae – Umm Ramool Branch Website

A standalone, single-page site for the Umm Ramool branch of Tire.ae, built with React 19, Vite and Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # serve the production build
```

Requires Node.js 18+.

## Where to edit things

| What | File |
|---|---|
| Phone, WhatsApp, email, address, hours, socials, map, links | `src/config/site.js` |
| Turn the extra 5% branch discount on/off | `src/config/site.js` → `branchDiscount.enabled` |
| Booking time-slot range | `src/config/site.js` → `booking` |
| Brand colours and fonts | `src/index.css` → `@theme` |
| Photos (swap in owner photos) | `public/images/` + `src/config/images.js` |
| Services list | `src/data/services.js` |
| Tyre brands | `src/data/brands.js` |
| Live Google reviews / rating | `src/data/reviews.js` |
| Booking backend / email / WhatsApp API | `src/lib/booking.js` → `submitBooking()` |

Values marked `TO CONFIRM` in `site.js` are waiting for the owner. Setting `address.street`, `address.landmark`, `hours.daily` or `hours.notice` makes them show up on the site automatically.

## Notes

- **Logo:** the official Tire.ae logo, downloaded from tire.ae (`public/brand/`).
- **Colours:** navy `#030366` and orange `#F15A24`, sampled from the logo file. They are not from an official brand guide.
- **Photos:** illustrative stock photos from Unsplash. They are not photos of the branch.
- **Booking form:** validates input and builds a summary. It does **not** send or store anything. The customer is told this clearly and offered a pre-filled WhatsApp message or a phone call.
