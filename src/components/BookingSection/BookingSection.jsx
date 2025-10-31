import React, { useState } from 'react'
import Calendar from '../Calendar/Calendar'

const BookingSection = () => {
  const [showCalendar, setShowCalendar] = useState(false)

  return (
    <section id="booking" className="section-padding bg-secondary-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="heading-primary mb-6">
            Ready to <span className="text-gradient">Transform</span> Your Business?
          </h2>
          <p className="text-xl text-body max-w-3xl mx-auto mb-8">
            Schedule a free 30-minute consultation to discover how automation can save you time and money.
            We'll analyze your current processes and show you exactly what's possible.
          </p>

          {!showCalendar && (
            <div className="space-y-6">
              <button
                onClick={() => setShowCalendar(true)}
                className="btn-primary text-lg px-8 py-4 hover:transform hover:scale-105 transition-all duration-200"
              >
                Schedule Free Consultation
              </button>

              {/* Benefits */}
              <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12">
                <div className="bg-white p-6 rounded-xl shadow-soft">
                  <div className="text-primary-600 mb-3">
                    <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-secondary-900 mb-2">30-Minute Session</h3>
                  <p className="text-muted text-sm">Focused consultation tailored to your business needs</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-soft">
                  <div className="text-accent-600 mb-3">
                    <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-secondary-900 mb-2">100% Free</h3>
                  <p className="text-muted text-sm">No obligations, just valuable insights for your business</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-soft">
                  <div className="text-primary-600 mb-3">
                    <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-secondary-900 mb-2">Instant ROI Analysis</h3>
                  <p className="text-muted text-sm">See potential savings and time benefits immediately</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {showCalendar && (
          <Calendar onClose={() => setShowCalendar(false)} />
        )}
      </div>
    </section>
  )
}

export default BookingSection