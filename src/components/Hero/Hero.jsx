import React from 'react'

const Hero = () => {
  const scrollToBooking = () => {
    const element = document.getElementById('booking')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="bg-secondary-50 section-padding">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="text-center lg:text-left">
            {/* Trust Badge */}
            <div className="inline-flex items-center bg-accent-100 text-accent-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Trusted by 50+ Small Businesses
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-900 leading-tight mb-6 animate-fade-in">
              Save <span className="text-gradient">20+ Hours</span> Per Week with 
              <br className="hidden md:block" />
              AI-Powered Business Automation
            </h1>

            {/* Subheading */}
            <p className="text-xl text-body mb-8 animate-slide-up">
              ScaleTrail AI transforms your repetitive business tasks into intelligent, automated workflows using n8n. 
              Reduce operational costs by up to 60% while eliminating human errors.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mb-8">
              <button 
                onClick={scrollToBooking}
                className="btn-primary text-lg px-8 py-4 hover:transform hover:scale-105 transition-all duration-200 animate-bounce-gentle"
              >
                Book Free Consultation
              </button>
              <button 
                onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}
                className="btn-secondary text-lg px-8 py-4"
              >
                View Our Services
              </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 text-center lg:text-left">
              <div>
                <div className="text-2xl font-bold text-primary-600">20+</div>
                <div className="text-sm text-muted">Hours Saved/Week</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent-600">60%</div>
                <div className="text-sm text-muted">Cost Reduction</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary-600">95%</div>
                <div className="text-sm text-muted">Fewer Errors</div>
              </div>
            </div>
          </div>

          {/* Right Column - Hero Image */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-large p-8 relative overflow-hidden">
              {/* Placeholder for automation dashboard/workflow image */}
              <div className="aspect-[4/3] bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl flex items-center justify-center relative">
                {/* Mock Dashboard UI */}
                <div className="w-full h-full relative">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <span className="font-semibold text-secondary-900">n8n Automation</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-accent-500 rounded-full"></div>
                      <span className="text-xs text-accent-600 font-medium">Active</span>
                    </div>
                  </div>

                  {/* Workflow Nodes */}
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-secondary-900">Email Trigger</div>
                        <div className="text-xs text-muted">New customer inquiry</div>
                      </div>
                      <div className="text-xs text-accent-600 font-medium">✓ 1,247 processed</div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-secondary-900">CRM Update</div>
                        <div className="text-xs text-muted">Auto-create lead record</div>
                      </div>
                      <div className="text-xs text-accent-600 font-medium">✓ 1,247 created</div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-secondary-900">Auto Response</div>
                        <div className="text-xs text-muted">Send welcome email</div>
                      </div>
                      <div className="text-xs text-accent-600 font-medium">✓ 1,247 sent</div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="mt-6 pt-4 border-t border-secondary-200">
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-lg font-bold text-primary-600">15.2h</div>
                        <div className="text-xs text-muted">Time Saved This Week</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-accent-600">$2,400</div>
                        <div className="text-xs text-muted">Cost Savings</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-accent-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                Live Dashboard
              </div>
              <div className="absolute -bottom-4 -left-4 bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                Real Results
              </div>
            </div>
          </div>
        </div>

        {/* Trust Indicators - Moved Below */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-16">
          <div className="flex flex-col items-center text-center">
            <div className="bg-primary-100 p-3 rounded-full mb-3">
              <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-secondary-900 mb-1">Save Time</h3>
            <p className="text-muted text-sm">Average 20+ hours saved per week</p>
          </div>
          
          <div className="flex flex-col items-center text-center">
            <div className="bg-accent-100 p-3 rounded-full mb-3">
              <svg className="w-6 h-6 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
            </div>
            <h3 className="font-semibold text-secondary-900 mb-1">Reduce Costs</h3>
            <p className="text-muted text-sm">Up to 60% reduction in operational costs</p>
          </div>
          
          <div className="flex flex-col items-center text-center">
            <div className="bg-primary-100 p-3 rounded-full mb-3">
              <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-secondary-900 mb-1">Eliminate Errors</h3>
            <p className="text-muted text-sm">95% reduction in manual errors</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero