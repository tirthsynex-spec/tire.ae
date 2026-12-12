import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, description, align = 'center', light = false }) {
  const centered = align === 'center'
  return (
    <Reveal className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <p
          className={`mb-3 inline-flex items-center gap-2 text-sm font-semibold tracking-[0.18em] uppercase ${
            light ? 'text-accent-400' : 'text-accent-600'
          }`}
        >
          <span className="h-0.5 w-6 rounded-full bg-current" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-4xl leading-[1.05] font-bold tracking-tight uppercase sm:text-5xl ${
          light ? 'text-white' : 'text-brand-800'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? 'text-brand-100/80' : 'text-muted'}`}>
          {description}
        </p>
      )}
    </Reveal>
  )
}
