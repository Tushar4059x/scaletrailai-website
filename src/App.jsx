import React, { useEffect, useState } from 'react'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import ClientLogos from './components/ClientLogos/ClientLogos'
import Services from './components/Services/Services'
import CaseStudy from './components/CaseStudy/CaseStudy'
import Testimonials from './components/Testimonials/Testimonials'
import BookingSection from './components/BookingSection/BookingSection'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import { preloadCriticalResources, throttle } from './utils/performance'

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    // Preload critical resources for better performance
    preloadCriticalResources()

    // Handle scroll to show/hide scroll-to-top button
    const handleScroll = throttle(() => {
      setShowScrollTop(window.pageYOffset > 300)
    }, 100)

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <ClientLogos />
        <Services />
        <CaseStudy />
        <Testimonials />
        <BookingSection />
        <Contact />
      </main>
      <Footer />
      
      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-primary-600 text-white p-3 rounded-full shadow-lg hover:bg-primary-700 transition-all duration-200 hover:scale-110 z-50"
          aria-label="Scroll to top"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}
    </div>
  )
}

export default App