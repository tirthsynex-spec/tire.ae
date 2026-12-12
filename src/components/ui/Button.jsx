const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60'

const variants = {
  primary:
    'bg-accent-500 text-white shadow-lg shadow-accent-500/25 hover:bg-accent-600 hover:shadow-accent-600/30 hover:-translate-y-0.5',
  secondary:
    'bg-brand-800 text-white shadow-lg shadow-brand-800/20 hover:bg-brand-700 hover:-translate-y-0.5',
  whatsapp:
    'bg-whatsapp text-white shadow-lg shadow-whatsapp/25 hover:bg-whatsapp-dark hover:-translate-y-0.5',
  outline:
    'border border-slate-300 bg-white text-brand-800 hover:border-brand-800 hover:bg-brand-50',
  ghostLight:
    'border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/20 hover:border-white/40',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-3 text-[15px]',
  lg: 'px-7 py-4 text-base',
}

/**
 * Renders an <a> when `href` is supplied, otherwise a <button>.
 * External links (http/https) open in a new tab automatically.
 */
export default function Button({
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconRight: IconRight,
  className = '',
  children,
  ...props
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`
  const content = (
    <>
      {Icon && <Icon className="size-[1.15em] shrink-0" aria-hidden="true" />}
      {children}
      {IconRight && <IconRight className="size-[1.15em] shrink-0" aria-hidden="true" />}
    </>
  )

  if (href) {
    const external = /^https?:\/\//.test(href)
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  )
}
