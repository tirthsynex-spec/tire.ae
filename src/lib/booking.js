import { site } from '../config/site'
import { serviceOptions } from '../data/services'

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */

const pad = (n) => String(n).padStart(2, '0')

/** Local date as YYYY-MM-DD (avoids UTC shift from toISOString). */
export const toDateInput = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export const todayInput = () => toDateInput(new Date())

export const maxDateInput = () => {
  const d = new Date()
  d.setDate(d.getDate() + site.booking.maxDaysAhead)
  return toDateInput(d)
}

export const formatSlot = (h) => {
  const suffix = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 === 0 ? 12 : h % 12
  return `${hour}:00 ${suffix}`
}

/** Hourly slots from config; past slots are removed when the date is today. */
export function getTimeSlots(date) {
  const { firstSlotHour, lastSlotHour } = site.booking
  const now = new Date()
  const isToday = date === todayInput()
  const slots = []
  for (let h = firstSlotHour; h <= lastSlotHour; h++) {
    if (isToday && h <= now.getHours()) continue
    slots.push({ value: `${pad(h)}:00`, label: formatSlot(h) })
  }
  return slots
}

export const vehicleYears = (() => {
  const current = new Date().getFullYear() + 1
  return Array.from({ length: 36 }, (_, i) => String(current - i))
})()

export const serviceLabel = (id) => serviceOptions.find((o) => o.value === id)?.label ?? id

/* ------------------------------------------------------------------ */
/* Validation                                                         */
/* ------------------------------------------------------------------ */

const UAE_MOBILE = /^(?:\+?971|00971|0)?5\d{8}$/
const INTERNATIONAL = /^(?:\+|00)\d{8,15}$/
const TYRE_SIZE = /^\d{3}\s*\/\s*\d{2}\s*Z?R?F?\s*-?\s*\d{2}(\.\d)?$/i

export const normalisePhone = (v) => v.replace(/[\s\-().]/g, '')

export function validateBooking(values) {
  const e = {}
  const name = values.name.trim()
  if (!name) e.name = 'Please enter your name.'
  else if (name.length < 2) e.name = 'Name looks too short.'

  const phone = normalisePhone(values.phone)
  if (!phone) e.phone = 'Please enter your mobile number.'
  else if (!UAE_MOBILE.test(phone) && !INTERNATIONAL.test(phone))
    e.phone = 'Enter a valid mobile number, e.g. 050 123 4567 or +971 50 123 4567.'

  if (!values.make.trim()) e.make = 'Please enter the vehicle make.'
  if (!values.model.trim()) e.model = 'Please enter the model.'
  if (!values.year) e.year = 'Select the year.'

  if (!values.service) e.service = 'Please choose a service.'

  if (values.tyreSize.trim() && !TYRE_SIZE.test(values.tyreSize.trim()))
    e.tyreSize = 'Use the format shown on the tyre sidewall, e.g. 225/45 R17.'

  if (values.location === 'mobile' && values.address.trim().length < 6)
    e.address = 'Please enter the address or area where you need the mobile service.'

  if (!values.date) e.date = 'Please choose a preferred date.'
  else if (values.date < todayInput()) e.date = 'The date cannot be in the past.'
  else if (values.date > maxDateInput()) e.date = `Please choose a date within the next ${site.booking.maxDaysAhead} days.`

  if (!values.time) e.time = 'Please choose a preferred time.'
  else if (values.date && !getTimeSlots(values.date).some((s) => s.value === values.time))
    e.time = 'That time is no longer available today – please pick another.'

  if (values.notes.length > 500) e.notes = 'Please keep notes under 500 characters.'
  if (!values.consent) e.consent = 'Please confirm we may contact you about this request.'

  return e
}

/* ------------------------------------------------------------------ */
/* Integration point                                                  */
/* ------------------------------------------------------------------ */

/** Human-readable summary, used for WhatsApp / email hand-off. */
export function buildBookingMessage(v) {
  const lines = [
    `Booking request – ${site.branchName}`,
    '',
    `Name: ${v.name.trim()}`,
    `Mobile: ${v.phone.trim()}`,
    `Vehicle: ${v.make.trim()} ${v.model.trim()} (${v.year})`,
    `Service: ${serviceLabel(v.service)}`,
    v.tyreSize.trim() && `Tyre size: ${v.tyreSize.trim().toUpperCase()}`,
    `Where: ${v.location === 'mobile' ? `Mobile service – ${v.address.trim()}` : 'At the Umm Ramool workshop'}`,
    `Preferred: ${new Date(`${v.date}T00:00`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })} at ${formatSlot(Number(v.time.slice(0, 2)))}`,
    v.notes.trim() && `Notes: ${v.notes.trim()}`,
  ]
  return lines.filter(Boolean).join('\n')
}

/**
 * Submit a booking.
 *
 * No backend is connected yet, so this does NOT send or store anything –
 * it resolves with `delivered: false` and the UI tells the customer so.
 *
 * To integrate later, replace the body with e.g.:
 *   const res = await fetch('/api/bookings', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(values) })
 *   return { delivered: res.ok }
 * …or an email service / WhatsApp Business API call.
 */
export async function submitBooking(values) {
  return { delivered: false, message: buildBookingMessage(values) }
}
