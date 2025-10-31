import React from 'react'

const Services = () => {
  const services = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      title: "Data Entry Automation",
      description: "Transform manual data entry into intelligent workflows that sync across all your business systems.",
      benefits: [
        "95% reduction in manual errors",
        "Save 15+ hours per week",
        "Real-time data synchronization"
      ],
      timeSavings: "15 hours/week",
      costSavings: "$2,400/month",
      examples: "CRM updates, invoice processing, inventory tracking"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      title: "Customer Support Automation",
      description: "Automate customer inquiries, ticket routing, and follow-ups to provide 24/7 support.",
      benefits: [
        "24/7 customer response",
        "80% faster ticket resolution",
        "Improved customer satisfaction"
      ],
      timeSavings: "25 hours/week",
      costSavings: "$3,200/month",
      examples: "Email responses, ticket routing, follow-up sequences"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      title: "Inventory Management",
      description: "Streamline inventory tracking, automated reordering, and supplier communications.",
      benefits: [
        "Never run out of stock",
        "Automated supplier orders",
        "Real-time inventory alerts"
      ],
      timeSavings: "12 hours/week",
      costSavings: "$1,800/month",
      examples: "Stock monitoring, purchase orders, supplier notifications"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: "Financial Reporting",
      description: "Automate financial data collection, report generation, and expense tracking.",
      benefits: [
        "Real-time financial insights",
        "Automated expense tracking",
        "Monthly reports generated automatically"
      ],
      timeSavings: "8 hours/week",
      costSavings: "$1,200/month",
      examples: "Expense reports, revenue tracking, tax preparation"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: "Marketing Automation",
      description: "Automate lead nurturing, email campaigns, and social media posting.",
      benefits: [
        "Consistent marketing presence",
        "Automated lead follow-up",
        "Higher conversion rates"
      ],
      timeSavings: "10 hours/week",
      costSavings: "$1,600/month",
      examples: "Email sequences, social posting, lead scoring"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "HR & Onboarding",
      description: "Streamline employee onboarding, time tracking, and HR processes.",
      benefits: [
        "Faster employee onboarding",
        "Automated time tracking",
        "Streamlined HR workflows"
      ],
      timeSavings: "6 hours/week",
      costSavings: "$960/month",
      examples: "New hire workflows, time sheets, performance tracking"
    }
  ]

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="heading-primary mb-6">
            Automation Services That <span className="text-gradient">Transform</span> Your Business
          </h2>
          <p className="text-xl text-body max-w-3xl mx-auto">
            We specialize in n8n automation workflows that eliminate repetitive tasks, 
            reduce costs, and free up your team to focus on growing your business.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div key={index} className="card card-hover group">
              <div className="text-primary-600 mb-4 group-hover:text-primary-700 transition-colors">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                {service.title}
              </h3>
              
              <p className="text-body mb-4">
                {service.description}
              </p>
              
              <div className="space-y-2 mb-4">
                {service.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center text-sm">
                    <svg className="w-4 h-4 text-accent-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-secondary-700">{benefit}</span>
                  </div>
                ))}
              </div>
              
              <div className="border-t border-secondary-100 pt-4">
                <div className="flex justify-between text-sm">
                  <div>
                    <span className="text-muted">Time Saved:</span>
                    <span className="font-medium text-secondary-900 ml-1">{service.timeSavings}</span>
                  </div>
                  <div>
                    <span className="text-muted">Cost Saved:</span>
                    <span className="font-medium text-accent-600 ml-1">{service.costSavings}</span>
                  </div>
                </div>
                <p className="text-xs text-muted mt-2">
                  Examples: {service.examples}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* n8n Platform Highlight */}
        <div className="bg-secondary-50 rounded-2xl p-8 text-center">
          <h3 className="heading-secondary mb-4">
            Powered by <span className="text-gradient">n8n</span> - The Leading Automation Platform
          </h3>
          <p className="text-body mb-6 max-w-2xl mx-auto">
            We leverage n8n's powerful workflow automation capabilities to create custom solutions 
            that integrate seamlessly with your existing business tools and processes.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-secondary-600">
            <span className="bg-white px-3 py-1 rounded-full">500+ Integrations</span>
            <span className="bg-white px-3 py-1 rounded-full">Visual Workflow Builder</span>
            <span className="bg-white px-3 py-1 rounded-full">Self-Hosted & Secure</span>
            <span className="bg-white px-3 py-1 rounded-full">Custom Logic Support</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services