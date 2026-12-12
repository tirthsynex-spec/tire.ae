import { site } from '../../config/site'

/**
 * Official Tire.ae logo (downloaded from tire.ae) with a branch sub-label.
 * The mark itself is never recoloured or stretched. On dark backgrounds
 * pass `onDark` to place it on a white plate instead of inverting it.
 */
export default function Logo({ onDark = false, showBranch = true, className = '' }) {
  const mark = (
    <picture>
      <source srcSet={site.logo.src} type="image/webp" />
      <img
        src={site.logo.fallback}
        alt={site.logo.alt}
        width="904"
        height="298"
        className="h-8 w-auto sm:h-9"
      />
    </picture>
  )

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {onDark ? <span className="rounded-lg bg-white px-3 py-2">{mark}</span> : mark}
      {showBranch && (
        <span
          className={`border-l pl-3 text-[11px] leading-tight whitespace-nowrap font-semibold tracking-[0.14em] uppercase ${
            onDark ? 'border-white/20 text-white/80' : 'border-slate-200 text-muted'
          }`}
        >
          Umm Ramool
          <br />
          Branch
        </span>
      )}
    </span>
  )
}
