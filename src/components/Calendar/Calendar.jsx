import React, { useState, useEffect } from 'react'
import { sendBookingEmail, sendFallbackEmail } from '../../utils/emailService'

const Calendar = ({ onClose }) => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' })
  
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: ''
  })

  // Available time slots (you can customize these)
  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
    '04:00 PM', '04:30 PM'
  ]

  // Get days in month
  const getDaysInMonth = (date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day))
    }
    
    return days
  }

  // Check if date is available (exclude weekends and past dates)
  const isDateAvailable = (date) => {
    if (!date) return false
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const dayOfWeek = date.getDay()
    return date >= today && dayOfWeek !== 0 && dayOfWeek !== 6 // Exclude Sunday (0) and Saturday (6)
  }

  // Format date for display
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  // Handle month navigation
  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate)
    newDate.setMonth(currentDate.getMonth() + direction)
    setCurrentDate(newDate)
    setSelectedDate(null)
    setSelectedTime(null)
  }

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setBookingData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Handle booking submission - redirect to Cal.com
  const handleBookingSubmit = (e) => {
    e.preventDefault()
    
    // Format date for Cal.com URL (YYYY-MM-DD format)
    const calDate = selectedDate.toISOString().split('T')[0]
    
    // Convert time to 24-hour format for Cal.com
    const convertTo24Hour = (time12h) => {
      const [time, modifier] = time12h.split(' ')
      let [hours, minutes] = time.split(':')
      if (hours === '12') {
        hours = '00'
      }
      if (modifier === 'PM') {
        hours = parseInt(hours, 10) + 12
      }
      return `${hours}:${minutes}`
    }
    
    const calTime = convertTo24Hour(selectedTime)
    
    // Create Cal.com URL with pre-filled data
    const calUrl = new URL('https://cal.com/tushargulyani/30min')
    
    // Add date and time parameters
    calUrl.searchParams.set('date', calDate)
    calUrl.searchParams.set('time', calTime)
    
    // Add user information as URL parameters (Cal.com will pre-fill these)
    if (bookingData.name) calUrl.searchParams.set('name', bookingData.name)
    if (bookingData.email) calUrl.searchParams.set('email', bookingData.email)
    if (bookingData.company) calUrl.searchParams.set('company', bookingData.company)
    if (bookingData.phone) calUrl.searchParams.set('phone', bookingData.phone)
    if (bookingData.message) calUrl.searchParams.set('notes', bookingData.message)
    
    // Open Cal.com in new tab with pre-filled information
    window.open(calUrl.toString(), '_blank', 'noopener,noreferrer')
    
    // Show success message
    setSubmitStatus({
      type: 'success',
      message: `Redirecting to Cal.com to complete your booking for ${formatDate(selectedDate)} at ${selectedTime}. The booking form will be pre-filled with your information.`
    })
    
    // Reset form after a delay
    setTimeout(() => {
      setBookingData({ name: '', email: '', company: '', phone: '', message: '' })
      setSelectedDate(null)
      setSelectedTime(null)
      setShowBookingForm(false)
      onClose()
    }, 3000)
  }

  const days = getDaysInMonth(currentDate)
  const monthYear = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  return (
    <div className="bg-white rounded-2xl shadow-large p-6 max-w-4xl mx-auto">
      {/* Status Message */}
      {submitStatus.message && (
        <div className={`p-4 rounded-lg mb-6 ${
          submitStatus.type === 'success' 
            ? 'bg-green-50 border border-green-200 text-green-800' 
            : 'bg-red-50 border border-red-200 text-red-800'
        }`}>
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium">{submitStatus.message}</span>
          </div>
        </div>
      )}

      {!showBookingForm ? (
        <>
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-semibold text-secondary-900">
              Select a Date & Time
            </h3>
            <button
              onClick={onClose}
              className="text-secondary-500 hover:text-secondary-700"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Calendar */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={() => navigateMonth(-1)}
                  className="p-2 hover:bg-secondary-100 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <h4 className="text-lg font-semibold text-secondary-900">{monthYear}</h4>
                <button
                  onClick={() => navigateMonth(1)}
                  className="p-2 hover:bg-secondary-100 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Days of week */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="p-2 text-center text-sm font-medium text-secondary-600">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar days */}
              <div className="grid grid-cols-7 gap-1">
                {days.map((date, index) => (
                  <button
                    key={index}
                    onClick={() => date && isDateAvailable(date) && setSelectedDate(date)}
                    disabled={!date || !isDateAvailable(date)}
                    className={`
                      p-3 text-sm rounded-lg transition-all duration-200
                      ${!date ? 'invisible' : ''}
                      ${!isDateAvailable(date) ? 'text-secondary-300 cursor-not-allowed' : 'hover:bg-primary-50 cursor-pointer'}
                      ${selectedDate && date && selectedDate.toDateString() === date.toDateString() 
                        ? 'bg-primary-600 text-white' 
                        : 'text-secondary-900'
                      }
                    `}
                  >
                    {date?.getDate()}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Slots */}
            <div>
              <h4 className="text-lg font-semibold text-secondary-900 mb-4">
                {selectedDate ? `Available Times for ${formatDate(selectedDate)}` : 'Select a date first'}
              </h4>
              
              {selectedDate ? (
                <div className="grid grid-cols-2 gap-2 max-h-80 overflow-y-auto">
                  {timeSlots.map(time => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`
                        p-3 text-sm rounded-lg border transition-all duration-200
                        ${selectedTime === time 
                          ? 'bg-primary-600 text-white border-primary-600' 
                          : 'bg-white text-secondary-900 border-secondary-200 hover:border-primary-300 hover:bg-primary-50'
                        }
                      `}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-secondary-500">
                  <svg className="w-12 h-12 mx-auto mb-4 text-secondary-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p>Please select a date to see available times</p>
                </div>
              )}

              {selectedDate && selectedTime && (
                <div className="mt-6 p-4 bg-primary-50 rounded-lg">
                  <h5 className="font-semibold text-secondary-900 mb-2">Selected Appointment:</h5>
                  <p className="text-secondary-700 mb-1">{formatDate(selectedDate)}</p>
                  <p className="text-secondary-700 mb-3">{selectedTime} (30 minutes)</p>
                  <button
                    onClick={() => setShowBookingForm(true)}
                    className="btn-primary w-full"
                  >
                    Continue to Cal.com
                  </button>
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        /* Booking Form */
        <div>
          <div className="text-center mb-6">
            <h3 className="text-2xl font-semibold text-secondary-900 mb-2">
              Complete Booking on Cal.com
            </h3>
            <div className="bg-primary-50 p-4 rounded-lg">
              <p className="font-medium text-primary-800">
                {formatDate(selectedDate)} at {selectedTime}
              </p>
              <p className="text-sm text-primary-600">30-minute consultation via Google Meet</p>
              <p className="text-xs text-muted mt-2">
                We'll redirect you to Cal.com to finalize your booking with automatic Google Meet link generation
              </p>
            </div>
          </div>

          <form onSubmit={handleBookingSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={bookingData.name}
                  onChange={handleInputChange}
                  required
                  className="input-field"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={bookingData.email}
                  onChange={handleInputChange}
                  required
                  className="input-field"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  name="company"
                  value={bookingData.company}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="Your company"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={bookingData.phone}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="(555) 123-4567"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                What would you like to discuss?
              </label>
              <textarea
                name="message"
                value={bookingData.message}
                onChange={handleInputChange}
                rows="3"
                className="input-field"
                placeholder="Brief description of your automation needs..."
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary flex-1 flex items-center justify-center"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Booking...
                  </>
                ) : (
                  'Book on Cal.com'
                )}
              </button>
              <button
                type="button"
                onClick={() => setShowBookingForm(false)}
                className="btn-outline"
              >
                Back to Calendar
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default Calendar