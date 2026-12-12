import { Star, ExternalLink, PenLine, Quote, Info } from 'lucide-react'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import { site } from '../config/site'
import { reviews, liveRating } from '../data/reviews'

function GoogleG(props) {
  return (
    <svg viewBox="0 0 48 48" {...props} aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0 1 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  )
}

function Stars({ value = 0, muted = false }) {
  return (
    <div className="flex gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`size-4 ${muted ? 'text-slate-200' : n <= value ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`}
          fill={muted ? 'currentColor' : undefined}
        />
      ))}
    </div>
  )
}

function ReviewCard({ review }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
      <div className="flex items-center justify-between">
        <Stars value={review.rating} />
        <GoogleG className="size-5" />
      </div>
      <p className="mt-4 flex-1 leading-relaxed text-ink">“{review.text}”</p>
      <p className="mt-5 text-sm font-semibold text-brand-800">
        {review.author}
        <span className="ml-2 font-normal text-muted">{new Date(review.date).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</span>
      </p>
    </article>
  )
}

function PlaceholderCard({ index }) {
  return (
    <div className="relative flex h-full flex-col rounded-3xl border-2 border-dashed border-slate-200 bg-white/60 p-7">
      <div className="flex items-center justify-between">
        <Stars muted />
        <Quote className="size-6 text-slate-200" aria-hidden="true" />
      </div>
      <div className="mt-5 flex-1 space-y-2.5" aria-hidden="true">
        <div className="h-3 w-full rounded-full bg-slate-100" />
        <div className="h-3 w-11/12 rounded-full bg-slate-100" />
        <div className="h-3 w-4/5 rounded-full bg-slate-100" />
        {index !== 1 && <div className="h-3 w-2/3 rounded-full bg-slate-100" />}
      </div>
      <div className="mt-6 flex items-center gap-3" aria-hidden="true">
        <div className="size-9 rounded-full bg-slate-100" />
        <div className="space-y-1.5">
          <div className="h-2.5 w-24 rounded-full bg-slate-100" />
          <div className="h-2 w-16 rounded-full bg-slate-100" />
        </div>
      </div>
      <p className="mt-6 text-xs font-semibold tracking-wider text-slate-400 uppercase">Live Google review slot</p>
    </div>
  )
}

export default function Reviews() {
  const hasReviews = reviews.length > 0

  return (
    <section id="reviews" className="bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Customer Reviews"
          title="What our customers say"
          description="We show genuine reviews straight from our Google Business Profile – never edited or hand-picked."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          {/* Google summary panel */}
          <Reveal className="flex flex-col justify-between rounded-3xl bg-brand-800 p-8 text-white lg:col-span-4">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid size-12 place-items-center rounded-xl bg-white">
                  <GoogleG className="size-7" />
                </span>
                <div>
                  <p className="font-semibold">Google Reviews</p>
                  <p className="text-sm text-brand-100/70">{site.branchName}</p>
                </div>
              </div>

              {liveRating ? (
                <div className="mt-8">
                  <p className="font-display text-6xl font-extrabold">{liveRating.rating.toFixed(1)}</p>
                  <p className="mt-1 text-brand-100/80">Based on {liveRating.count} Google reviews</p>
                </div>
              ) : (
                <p className="mt-8 leading-relaxed text-brand-100/80">
                  Read what drivers say about the Umm Ramool branch on Google, or share your own experience after your
                  visit.
                </p>
              )}
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <Button href={site.reviews.readReviewsUrl} icon={ExternalLink}>
                Read reviews on Google
              </Button>
              <Button href={site.reviews.writeReviewUrl} variant="ghostLight" icon={PenLine}>
                Write a review
              </Button>
            </div>
          </Reveal>

          {/* Review cards */}
          <div className="lg:col-span-8">
            {!hasReviews && (
              <Reveal className="mb-5 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
                <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <p>
                  <strong className="font-semibold">Placeholder layout.</strong> Live Google reviews and the branch rating
                  will appear here once the Google Business Profile integration is connected.
                </p>
              </Reveal>
            )}
            <div className="grid gap-5 md:grid-cols-3">
              {hasReviews
                ? reviews.slice(0, 3).map((r, i) => (
                    <Reveal key={i} delay={i * 80}>
                      <ReviewCard review={r} />
                    </Reveal>
                  ))
                : [0, 1, 2].map((i) => (
                    <Reveal key={i} delay={i * 80}>
                      <PlaceholderCard index={i} />
                    </Reveal>
                  ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
