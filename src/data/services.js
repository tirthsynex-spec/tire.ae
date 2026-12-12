import {
  CircleDot,
  Crosshair,
  Scale,
  ShieldCheck,
  Droplet,
  BatteryCharging,
  Wrench,
  Zap,
  Disc3,
  ClipboardCheck,
  Truck,
} from 'lucide-react'

/**
 * Services confirmed for the Umm Ramool branch (Phase 1 research, section 2).
 * Brand-wide extras (AC, car wash, detailing, tint, PPF, body & paint, rims)
 * are deliberately NOT listed until the owner confirms them for this branch.
 *
 * `id` is used as the value in the booking form's service dropdown.
 */
export const services = [
  {
    id: 'tyres',
    title: 'Tyre Sales & Fitting',
    description:
      'Tyres from leading international and value brands for sedans, SUVs and 4x4s – bought in-store or online, then fitted here.',
    icon: CircleDot,
    featured: true,
  },
  {
    id: 'alignment',
    title: 'Wheel Alignment',
    description:
      'Precision alignment that keeps your car tracking straight and helps your tyres wear evenly.',
    icon: Crosshair,
  },
  {
    id: 'balancing',
    title: 'Wheel Balancing',
    description:
      'Wheels balanced to cut vibration at speed for a smoother, more comfortable drive.',
    icon: Scale,
  },
  {
    id: 'tyre-service',
    title: 'Car Tyre Service',
    description:
      'Tyre replacement, puncture repair, balancing and tread inspection for grip, safety and durability.',
    icon: ShieldCheck,
  },
  {
    id: 'oil',
    title: 'Oil Change',
    description:
      'Old oil and filters replaced with quality products to reduce engine wear and extend engine life.',
    icon: Droplet,
  },
  {
    id: 'battery',
    title: 'Battery Replacement',
    description:
      'Battery testing, replacement and maintenance so your car starts reliably, even in the summer heat.',
    icon: BatteryCharging,
  },
  {
    id: 'mechanical',
    title: 'Mechanical Service',
    description:
      'Engine tuning plus suspension, steering and drivetrain repairs handled by our workshop team.',
    icon: Wrench,
  },
  {
    id: 'electrical',
    title: 'Electrical Service',
    description:
      'Diagnosis and repair of wiring faults, lights, alternators and on-board electronic systems.',
    icon: Zap,
  },
  {
    id: 'brakes',
    title: 'Brake & Suspension',
    description:
      'Brake inspections, pad and rotor replacement, fluid checks and suspension repairs.',
    icon: Disc3,
  },
  {
    id: 'service-packages',
    title: 'Minor & Major Service Packages',
    description:
      'Service packages for Toyota, Nissan, Honda, Lexus, Kia, Hyundai, Mitsubishi and other makes.',
    icon: ClipboardCheck,
  },
  {
    id: 'mobile',
    title: 'Mobile Tyre Fitting',
    description:
      'Our mobile team can fit your tyres at your home or office. Charges and timing are confirmed when you book.',
    icon: Truck,
    featured: true,
  },
]

export const serviceOptions = [
  ...services.map(({ id, title }) => ({ value: id, label: title })),
  { value: 'other', label: 'Other / Not sure – please advise' },
]
