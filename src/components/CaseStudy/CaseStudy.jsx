import React from 'react'

const CaseStudy = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="heading-primary mb-6">
            Real Results: <span className="text-gradient">Before vs After</span>
          </h2>
          <p className="text-xl text-body max-w-3xl mx-auto">
            See the dramatic transformation when manual processes become intelligent automation workflows.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Case Study: Customer Onboarding */}
          <div className="bg-secondary-50 rounded-2xl p-8 mb-12">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-semibold text-secondary-900 mb-2">
                Customer Onboarding Automation
              </h3>
              <p className="text-muted">TechStart Inc - SaaS Company</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Before */}
              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium mr-3">
                    BEFORE
                  </div>
                  <span className="text-red-700 font-medium">Manual Process</span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-red-600 font-bold text-sm">1</span>
                    </div>
                    <div>
                      <div className="font-medium text-secondary-900">Manual Email Review</div>
                      <div className="text-sm text-muted">Staff manually checks and responds to inquiries</div>
                      <div className="text-xs text-red-600 font-medium mt-1">⏱️ 45 minutes per customer</div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-red-600 font-bold text-sm">2</span>
                    </div>
                    <div>
                      <div className="font-medium text-secondary-900">Manual CRM Entry</div>
                      <div className="text-sm text-muted">Copy-paste customer data into multiple systems</div>
                      <div className="text-xs text-red-600 font-medium mt-1">⏱️ 30 minutes per customer</div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-red-600 font-bold text-sm">3</span>
                    </div>
                    <div>
                      <div className="font-medium text-secondary-900">Manual Follow-up</div>
                      <div className="text-sm text-muted">Remember to send welcome emails and materials</div>
                      <div className="text-xs text-red-600 font-medium mt-1">⏱️ 2+ hours per customer</div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-red-200">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600 mb-1">4+ Hours</div>
                    <div className="text-sm text-red-700">Per Customer Onboarded</div>
                    <div className="text-xs text-muted mt-1">High error rate, inconsistent experience</div>
                  </div>
                </div>
              </div>

              {/* After */}
              <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium mr-3">
                    AFTER
                  </div>
                  <span className="text-green-700 font-medium">Automated Workflow</span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-medium text-secondary-900">Auto Email Processing</div>
                      <div className="text-sm text-muted">n8n instantly captures and categorizes inquiries</div>
                      <div className="text-xs text-green-600 font-medium mt-1">⚡ Instant processing</div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-medium text-secondary-900">Auto CRM Integration</div>
                      <div className="text-sm text-muted">Data flows seamlessly into all connected systems</div>
                      <div className="text-xs text-green-600 font-medium mt-1">⚡ Real-time sync</div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-medium text-secondary-900">Smart Follow-up Sequences</div>
                      <div className="text-sm text-muted">Personalized emails sent automatically at optimal times</div>
                      <div className="text-xs text-green-600 font-medium mt-1">⚡ Automated delivery</div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-green-200">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600 mb-1">15 Minutes</div>
                    <div className="text-sm text-green-700">Per Customer Onboarded</div>
                    <div className="text-xs text-muted mt-1">Zero errors, consistent experience</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Results Summary */}
            <div className="mt-8 bg-white rounded-xl p-6 border-2 border-primary-200">
              <div className="text-center mb-4">
                <h4 className="text-lg font-semibold text-secondary-900 mb-2">Transformation Results</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary-600 mb-1">94%</div>
                  <div className="text-sm text-muted">Time Reduction</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent-600 mb-1">15h</div>
                  <div className="text-sm text-muted">Saved Per Week</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary-600 mb-1">$2,400</div>
                  <div className="text-sm text-muted">Monthly Savings</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent-600 mb-1">100%</div>
                  <div className="text-sm text-muted">Error Reduction</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-body mb-6">
            Ready to see similar results in your business?
          </p>
          <button 
            onClick={() => document.getElementById('booking').scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary text-lg px-8 py-4"
          >
            Get Your Custom Automation Plan
          </button>
        </div>
      </div>
    </section>
  )
}

export default CaseStudy