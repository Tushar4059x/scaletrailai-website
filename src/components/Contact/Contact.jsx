import React, { useState } from 'react'
import { sendContactEmail, sendFallbackEmail } from '../../utils/emailService'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    automationNeeds: []
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' })

  const automationOptions = [
    'Data Entry Automation',
    'Customer Support',
    'Inventory Management',
    'Financial Reporting',
    'Marketing Automation',
    'HR & Onboarding',
    'Other'
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleCheckboxChange = (option) => {
    setFormData(prev => ({
      ...prev,
      automationNeeds: prev.automationNeeds.includes(option)
        ? prev.automationNeeds.filter(item => item !== option)
        : [...prev.automationNeeds, option]
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus({ type: '', message: '' })
    
    try {
      // Try EmailJS first
      const result = await sendContactEmail(formData)
      
      if (result.success) {
        setSubmitStatus({ 
          type: 'success', 
          message: 'Thank you for your message! We\'ll get back to you within 24 hours.' 
        })
        setFormData({
          name: '',
          email: '',
          company: '',
          message: '',
          automationNeeds: []
        })
      } else {
        // Fallback to mailto
        const fallbackResult = sendFallbackEmail(formData, 'contact')
        setSubmitStatus({ 
          type: 'info', 
          message: fallbackResult.message 
        })
      }
    } catch (error) {
      // Final fallback
      const fallbackResult = sendFallbackEmail(formData, 'contact')
      setSubmitStatus({ 
        type: 'info', 
        message: 'Opening your email client. Please send the pre-filled email to complete your inquiry.' 
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="heading-primary mb-6">
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <p className="text-xl text-body max-w-3xl mx-auto">
            Have questions about automation? Want to discuss a specific project? 
            We're here to help you transform your business operations.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="heading-secondary mb-6">Get in Touch</h3>
              <p className="text-body mb-8">
                Ready to start your automation journey? We'd love to hear from you. 
                Choose the method that works best for you.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-primary-100 p-3 rounded-lg">
                  <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-secondary-900 mb-1">Email Us</h4>
                  <p className="text-body mb-2">workwithtushargulyani@gmail.com</p>
                  <p className="text-sm text-muted">We respond within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-accent-100 p-3 rounded-lg">
                  <svg className="w-6 h-6 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-secondary-900 mb-1">Business Hours</h4>
                  <p className="text-body mb-1">Monday - Friday: 9:00 AM - 6:00 PM PST</p>
                  <p className="text-body mb-2">Saturday: 10:00 AM - 2:00 PM PST</p>
                  <p className="text-sm text-muted">Sunday: Closed</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-primary-100 p-3 rounded-lg">
                  <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-secondary-900 mb-1">Response Time</h4>
                  <p className="text-body mb-2">Average response: 4 hours</p>
                  <p className="text-sm text-muted">Emergency support available for existing clients</p>
                </div>
              </div>
            </div>

            {/* Quick Action */}
            <div className="bg-secondary-50 p-6 rounded-xl">
              <h4 className="font-semibold text-secondary-900 mb-2">Prefer to Talk?</h4>
              <p className="text-body mb-4">
                Book a free 15-minute discovery call to discuss your automation needs.
              </p>
              <button 
                onClick={() => document.getElementById('booking').scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
              >
                Schedule Call
              </button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-secondary-50 p-8 rounded-2xl">
            <h3 className="text-2xl font-semibold text-secondary-900 mb-6">
              Send us a Message
            </h3>
            
            {/* Status Message */}
            {submitStatus.message && (
              <div className={`p-4 rounded-lg mb-6 ${
                submitStatus.type === 'success' 
                  ? 'bg-green-50 border border-green-200 text-green-800' 
                  : submitStatus.type === 'error'
                  ? 'bg-red-50 border border-red-200 text-red-800'
                  : 'bg-blue-50 border border-blue-200 text-blue-800'
              }`}>
                <div className="flex items-center">
                  {submitStatus.type === 'success' && (
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  )}
                  {submitStatus.type === 'error' && (
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  )}
                  {submitStatus.type === 'info' && (
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  )}
                  <span className="text-sm font-medium">{submitStatus.message}</span>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="input-field"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="input-field"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Company
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="Your company name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-3">
                  Interested in (select all that apply)
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {automationOptions.map((option) => (
                    <label key={option} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.automationNeeds.includes(option)}
                        onChange={() => handleCheckboxChange(option)}
                        className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                      />
                      <span className="ml-2 text-sm text-secondary-700">{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows="4"
                  className="input-field"
                  placeholder="Tell us about your current challenges and what you'd like to automate..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full flex items-center justify-center"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted">
                🔒 Your information is secure and will never be shared
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact