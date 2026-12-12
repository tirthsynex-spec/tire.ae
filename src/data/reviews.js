/**
 * CUSTOMER REVIEWS
 * ------------------------------------------------------------------
 * Intentionally empty. Do NOT add invented reviews or a hard-coded rating.
 *
 * When a live Google reviews feed is connected (Google Places API or an
 * approved widget), map each review to this shape and the Reviews section
 * will render real cards instead of the placeholder layout:
 *
 * {
 *   author: 'First name',          // with Google display terms / consent
 *   rating: 5,                     // 1–5
 *   date: '2026-11-02',            // ISO date
 *   text: 'Review excerpt…',
 *   source: 'Google',
 * }
 *
 * The live overall rating should likewise come from the API:
 *   { rating: number, count: number } | null
 */
export const reviews = []
export const liveRating = null
