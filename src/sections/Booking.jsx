import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Warehouse,
  Truck,
  CalendarCheck,
  CheckCircle2,
  Phone,
  Pencil,
  RotateCcw,
  Info,
  Clock,
  ShieldCheck,
  MessageSquareText,
  ChevronDown,
  Loader2,
} from 'lucide-react'
import Container from '../components/ui/Container'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import FormField, { fieldProps } from '../components/ui/FormField'
import { WhatsAppIcon } from '../components/ui/BrandIcons'
import { serviceOptions } from '../data/services'
import { site, whatsappLink, hoursLabel } from '../config/site'
import {
  validateBooking,
  submitBooking,
  getTimeSlots,
  todayInput,
  maxDateInput,
  vehicleYears,
  serviceLabel,
  formatSlot,
} from '../lib/booking'

const initialValues = {
  name: '',
  phone: '',
  make: '',
  model: '',
  year: '',
  service: '',
  tyreSize: '',
  location: 'workshop',
  address: '',
  date: '',
  time: '',
  notes: '',
  consent: false,
}

// Order used to focus the first invalid field.
const fieldOrder = ['name', 'phone', 'make', 'model', 'year', 'service', 'tyreSize', 'address', 'date', 'time', 'notes', 'consent']

function Select({ children, ...props }) {
  return (
    <div className="relative">
      <select className="field appearance-none pr-10" {...props}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
    </div>
  )
}

function LocationOption({ value, current, onChange, icon: Icon, title, text }) {
  const checked = current === value
  return (
    <label
      className={`relative flex cursor-pointer gap-4 rounded-2xl border-2 p-4 transition ${
        checked ? 'border-brand-800 bg-brand-50/70' : 'border-slate-200 bg-white hover:border-slate-300'
      }`}
    >
      <input
        type="radio"
        name="location"
        value={value}
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <span
        className={`grid size-11 shrink-0 place-items-center rounded-xl transition ${
          checked ? 'bg-brand-800 text-white' : 'bg-surface text-brand-800'
        }`}
      >
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <span>
        <span className="block font-semibold text-ink">{title}</span>
        <span className="mt-0.5 block text-sm text-muted">{text}</span>
      </span>
      <span
        className={`absolute top-4 right-4 grid size-5 place-items-center rounded-full border-2 transition peer-focus-visible:ring-4 peer-focus-visible:ring-brand-100 ${
          checked ? 'border-brand-800' : 'border-slate-300'
        }`}
        aria-hidden="true"
      >
        {checked && <span className="size-2.5 rounded-full bg-brand-800" />}
      </span>
    </label>
  )
}

function Confirmation({ values, message, onEdit, onReset }) {
  const rows = [
    ['Name', values.name],
    ['Mobile', values.phone],
    ['Vehicle', `${values.make} ${values.model} (${values.year})`],
    ['Service', serviceLabel(values.service)],
    values.tyreSize && ['Tyre size', values.tyreSize.toUpperCase()],
    ['Location', values.location === 'mobile' ? `Mobile service â€“ ${values.address}` : 'Umm Ramool workshop'],
    [
      'Preferred',
      `${new Date(`${values.date}T00:00`).toLocaleDateString('en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      })}, ${formatSlot(Number(values.time.slice(0, 2)))}`,
    ],
    values.notes && ['Notes', values.notes],
  ].filter(Boolean)

  return (
    <div role="status" aria-live="polite" className="p-6 sm:p-10">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="size-8" aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-display text-3xl font-bold text-brand-800 uppercase">Your request is ready</h3>
          <p className="text-muted">Thanks, {values.name.split(' ')[0]}. One last step to reach our team.</p>
        </div>
      </div>

      <div className="mt-6 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <p>
          <strong>Your booking has not been sent yet.</strong> Online booking isn&apos;t connected to our system yet, so
          please send these details to us on WhatsApp (pre-filled below) or call{' '}
          <a href={site.contact.phoneHref} className="font-semibold underline">
            {site.contact.phoneDisplay}
          </a>
          . Our team will confirm availability, stock and price with you.
        </p>
      </div>

      <dl className="mt-6 divide-y divide-slate-100 rounded-2xl border border-slate-200">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-1 px-5 py-3 sm:grid-cols-3 sm:gap-4">
            <dt className="text-sm font-medium text-muted">{k}</dt>
            <dd className="text-[15px] font-medium break-words text-ink sm:col-span-2">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Button href={whatsappLink(message)} variant="whatsapp" size="lg" icon={WhatsAppIcon}>
          Send on WhatsApp
        </Button>
        <Button href={site.contact.phoneHref} variant="secondary" size="lg" icon={Phone}>
          Call {site.contact.phoneDisplay}
        </Button>
      </div>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
        <button type="button" onClick={onEdit} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-800 hover:text-accent-600">
          <Pencil className="size-4" aria-hidden="true" /> Edit details
        </button>
        <button type="button" onClick={onReset} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-800 hover:text-accent-600">
          <RotateCcw className="size-4" aria-hidden="true" /> Start a new request
        </button>
      </div>
    </div>
  )
}

export default function Booking({ preset }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | ready
  const [message, setMessage] = useState('')
  const formRef = useRef(null)
  const panelRef = useRef(null)

  // Service chosen from a service card ("Book this service").
  useEffect(() => {
    if (!preset?.service) return
    setValues((v) => ({
      ...v,
      service: preset.service,
      location: preset.service === 'mobile' ? 'mobile' : v.location,
    }))
    setStatus((s) => (s === 'ready' ? 'idle' : s))
  }, [preset])

  const slots = useMemo(() => (values.date ? getTimeSlots(values.date) : []), [values.date])
  const timeHint = !values.date
    ? 'Choose a date first'
    : slots.length === 0
      ? 'No slots left today â€“ please pick another date'
      : 'Weâ€™ll confirm the exact slot with you'

  const update = (name, value) => {
    const next = { ...values, [name]: value }
    // Clear a chosen time that is no longer valid for the new date.
    if (name === 'date' && next.time && !getTimeSlots(value).some((s) => s.value === next.time)) next.time = ''
    setValues(next)
    // Live re-validation once a field has been touched.
    if (touched[name] || errors[name]) {
      const all = validateBooking(next)
      setErrors((e) => ({ ...e, [name]: all[name] }))
    }
  }

  const onChange = (e) => {
    const { name, value, type, checked } = e.target
    update(name, type === 'checkbox' ? checked : value)
  }

  const onBlur = (e) => {
    const { name } = e.target
    setTouched((t) => ({ ...t, [name]: true }))
    const all = validateBooking(values)
    setErrors((prev) => ({ ...prev, [name]: all[name] }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const found = validateBooking(values)
    setErrors(found)
    setTouched(Object.fromEntries(fieldOrder.map((f) => [f, true])))
    const first = fieldOrder.find((f) => found[f])
    if (first) {
      formRef.current?.querySelector(`[name="${first}"]`)?.focus()
      return
    }
    setStatus('submitting')
    const result = await submitBooking(values)
    setMessage(result.message)
    setStatus('ready')
    requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  const reset = () => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
    setStatus('idle')
  }

  const err = (name) => (touched[name] ? errors[name] : undefined)
  const errorCount = Object.values(errors).filter(Boolean).length

  return (
    <section id="booking" className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-brand-50 to-transparent" aria-hidden="true" />
      <Container className="relative grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Intro column */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold tracking-[0.18em] text-accent-600 uppercase">
                <span className="h-0.5 w-6 rounded-full bg-current" aria-hidden="true" />
                Book an Appointment
              </p>
              <h2 className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-brand-800 uppercase sm:text-5xl">
                Book your service in under 2 minutes
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Tell us about your car and when suits you. Our team will get back to you to confirm the slot, tyre
                stock and price.
              </p>
            </Reveal>

            <Reveal delay={100} as="ul" className="mt-8 space-y-4">
              {[
                { icon: Clock, title: 'Pick a time that suits you', text: `${hoursLabel()}.` },
                { icon: Truck, title: 'Workshop or mobile', text: 'Visit the branch or have our mobile team come to you.' },
                { icon: ShieldCheck, title: 'No payment online', text: 'Pay by card, cash or Tabby when the work is done.' },
              ].map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-800 text-white">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">{title}</span>
                    <span className="text-sm text-muted">{text}</span>
                  </span>
                </li>
              ))}
            </Reveal>

            <Reveal delay={200} className="mt-8 rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-sm font-semibold text-ink">Prefer to talk to us?</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button href={site.contact.phoneHref} variant="outline" size="sm" icon={Phone}>
                  {site.contact.phoneDisplay}
                </Button>
                <Button href={whatsappLink()} variant="whatsapp" size="sm" icon={WhatsAppIcon}>
                  WhatsApp
                </Button>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Form card */}
        <Reveal delay={100} className="lg:col-span-8">
          <div
            ref={panelRef}
            className="scroll-mt-24 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-brand-900/10"
          >
            <div className="h-1.5 bg-gradient-to-r from-brand-800 via-brand-700 to-accent-500" aria-hidden="true" />

            {status === 'ready' ? (
              <Confirmation values={values} message={message} onEdit={() => setStatus('idle')} onReset={reset} />
            ) : (
              <form ref={formRef} noValidate onSubmit={onSubmit} className="space-y-8 p-6 sm:p-10">
                {/* Step 1 */}
                <fieldset className="space-y-5">
                  <legend className="flex items-center gap-3 font-display text-xl font-bold tracking-wide text-brand-800 uppercase">
                    <span className="grid size-8 place-items-center rounded-full bg-accent-500 font-sans text-sm text-white">1</span>
                    Your details
                  </legend>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField id="name" label="Full name" required error={err('name')}>
                      <input
                        {...fieldProps('name', err('name'))}
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Ahmed Khan"
                        className="field"
                        value={values.name}
                        onChange={onChange}
                        onBlur={onBlur}
                      />
                    </FormField>
                    <FormField id="phone" label="Mobile number" required error={err('phone')} hint="UAE or international number">
                      <input
                        {...fieldProps('phone', err('phone'), 'UAE or international number')}
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="050 123 4567"
                        className="field"
                        value={values.phone}
                        onChange={onChange}
                        onBlur={onBlur}
                      />
                    </FormField>
                  </div>
                </fieldset>

                {/* Step 2 */}
                <fieldset className="space-y-5 border-t border-slate-100 pt-8">
                  <legend className="flex items-center gap-3 font-display text-xl font-bold tracking-wide text-brand-800 uppercase">
                    <span className="grid size-8 place-items-center rounded-full bg-accent-500 font-sans text-sm text-white">2</span>
                    Vehicle & service
                  </legend>
                  <div className="grid gap-5 sm:grid-cols-6">
                    <FormField id="make" label="Make" required error={err('make')} className="sm:col-span-2">
                      <input
                        {...fieldProps('make', err('make'))}
                        type="text"
                        placeholder="e.g. Toyota"
                        className="field"
                        value={values.make}
                        onChange={onChange}
                        onBlur={onBlur}
                      />
                    </FormField>
                    <FormField id="model" label="Model" required error={err('model')} className="sm:col-span-2">
                      <input
                        {...fieldProps('model', err('model'))}
                        type="text"
                        placeholder="e.g. Land Cruiser"
                        className="field"
                        value={values.model}
                        onChange={onChange}
                        onBlur={onBlur}
                      />
                    </FormField>
                    <FormField id="year" label="Year" required error={err('year')} className="sm:col-span-2">
                      <Select {...fieldProps('year', err('year'))} value={values.year} onChange={onChange} onBlur={onBlur}>
                        <option value="">Select year</option>
                        {vehicleYears.map((y) => (
                          <option key={y} value={y}>
                            {y}
                          </option>
                        ))}
                        <option value="Older">Older</option>
                      </Select>
                    </FormField>

                    <FormField id="service" label="Service required" required error={err('service')} className="sm:col-span-4">
                      <Select {...fieldProps('service', err('service'))} value={values.service} onChange={onChange} onBlur={onBlur}>
                        <option value="">Choose a service</option>
                        {serviceOptions.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </Select>
                    </FormField>
                    <FormField
                      id="tyreSize"
                      label="Tyre size"
                      optional
                      error={err('tyreSize')}
                      hint="On the tyre sidewall"
                      className="sm:col-span-2"
                    >
                      <input
                        {...fieldProps('tyreSize', err('tyreSize'), 'On the tyre sidewall')}
                        type="text"
                        placeholder="225/45 R17"
                        className="field uppercase placeholder:normal-case"
                        value={values.tyreSize}
                        onChange={onChange}
                        onBlur={onBlur}
                      />
                    </FormField>
                  </div>
                </fieldset>

                {/* Step 3 */}
                <fieldset className="space-y-5 border-t border-slate-100 pt-8">
                  <legend className="flex items-center gap-3 font-display text-xl font-bold tracking-wide text-brand-800 uppercase">
                    <span className="grid size-8 place-items-center rounded-full bg-accent-500 font-sans text-sm text-white">3</span>
                    Where & when
                  </legend>

                  <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Service location">
                    <LocationOption
                      value="workshop"
                      current={values.location}
                      onChange={onChange}
                      icon={Warehouse}
                      title="At the workshop"
                      text={`Visit us in ${site.address.area}, ${site.address.city}`}
                    />
                    <LocationOption
                      value="mobile"
                      current={values.location}
                      onChange={onChange}
                      icon={Truck}
                      title="Mobile van service"
                      text="We come to your home or office"
                    />
                  </div>

                  {values.location === 'mobile' && (
                    <div className="space-y-3">
                      <FormField id="address" label="Service address / location" required error={err('address')}>
                        <textarea
                          {...fieldProps('address', err('address'))}
                          rows={2}
                          autoComplete="street-address"
                          placeholder="Building, street, area â€“ or paste a Google Maps pin link"
                          className="field resize-none"
                          value={values.address}
                          onChange={onChange}
                          onBlur={onBlur}
                        />
                      </FormField>
                      <p className="flex gap-2 rounded-xl bg-brand-50 px-4 py-3 text-sm text-brand-800">
                        <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                        Mobile service charges and arrival time depend on your location and are confirmed when we
                        call you.
                      </p>
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField id="date" label="Preferred date" required error={err('date')}>
                      <input
                        {...fieldProps('date', err('date'))}
                        type="date"
                        min={todayInput()}
                        max={maxDateInput()}
                        className="field"
                        value={values.date}
                        onChange={onChange}
                        onBlur={onBlur}
                      />
                    </FormField>
                    <FormField id="time" label="Preferred time" required error={err('time')} hint={timeHint}>
                      <Select
                        {...fieldProps('time', err('time'), timeHint)}
                        value={values.time}
                        onChange={onChange}
                        onBlur={onBlur}
                        disabled={!values.date || slots.length === 0}
                      >
                        <option value="">{values.date ? 'Select a time' : 'â€”'}</option>
                        {slots.map((s) => (
                          <option key={s.value} value={s.value}>
                            {s.label}
                          </option>
                        ))}
                      </Select>
                    </FormField>
                  </div>

                  <FormField id="notes" label="Additional notes" optional error={err('notes')} hint={`${values.notes.length}/500`}>
                    <textarea
                      {...fieldProps('notes', err('notes'), `${values.notes.length}/500`)}
                      rows={3}
                      maxLength={600}
                      placeholder="Tell us about the problem, preferred tyre brand, number of tyres, etc."
                      className="field resize-y"
                      value={values.notes}
                      onChange={onChange}
                      onBlur={onBlur}
                    />
                  </FormField>
                </fieldset>

                {/* Consent + submit */}
                <div className="space-y-6 border-t border-slate-100 pt-8">
                  <div>
                    <label className="flex cursor-pointer items-start gap-3 text-sm text-ink">
                      <input
                        type="checkbox"
                        name="consent"
                        checked={values.consent}
                        onChange={onChange}
                        aria-invalid={err('consent') ? 'true' : 'false'}
                        aria-describedby={err('consent') ? 'consent-error' : undefined}
                        className="mt-0.5 size-5 shrink-0 cursor-pointer rounded accent-brand-800"
                      />
                      <span>
                        I agree that Tire.ae may contact me by phone or WhatsApp about this booking request.
                        <span className="text-accent-600" aria-hidden="true">
                          {' '}
                          *
                        </span>
                      </span>
                    </label>
                    {err('consent') && (
                      <p id="consent-error" role="alert" className="mt-1.5 text-sm text-red-600">
                        {err('consent')}
                      </p>
                    )}
                  </div>

                  {errorCount > 0 && Object.keys(touched).length > 5 && (
                    <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                      Please fix {errorCount === 1 ? 'the highlighted field' : `the ${errorCount} highlighted fields`} above.
                    </p>
                  )}

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="flex items-center gap-2 text-xs text-muted">
                      <MessageSquareText className="size-4 shrink-0" aria-hidden="true" />
                      You&apos;ll review your request before sending it to us.
                    </p>
                    <Button type="submit" size="lg" icon={status === 'submitting' ? Loader2 : CalendarCheck} disabled={status === 'submitting'}>
                      Request Appointment
                    </Button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
