import { useCallback, useState } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import MobileActionBar from './components/layout/MobileActionBar'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import WhyChooseUs from './sections/WhyChooseUs'
import Brands from './sections/Brands'
import Reviews from './sections/Reviews'
import Booking from './sections/Booking'
import Contact from './sections/Contact'

export default function App() {
  // A new object each time so re-selecting the same service still applies.
  const [preset, setPreset] = useState(null)

  const bookService = useCallback((serviceId) => {
    setPreset({ service: serviceId })
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <>
      <a
        href="#booking"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-accent-500 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to booking form
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services onBook={bookService} />
        <WhyChooseUs />
        <Brands />
        <Reviews />
        <Booking preset={preset} />
        <Contact />
      </main>
      <Footer onBook={bookService} />
      <MobileActionBar />
    </>
  )
}
