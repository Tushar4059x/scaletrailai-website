import React from 'react'

const ClientLogos = () => {
  // Placeholder client data - replace with actual client logos
  const clients = [
    { name: 'TechStart Inc', logo: '🚀' },
    { name: 'GrowthCorp', logo: '📈' },
    { name: 'DataFlow Solutions', logo: '💾' },
    { name: 'AutoBiz Pro', logo: '⚡' },
    { name: 'SmartOps Ltd', logo: '🎯' },
    { name: 'EfficiencyFirst', logo: '✨' }
  ]

  return (
    <section className="py-12 bg-white border-y border-secondary-100">
      <div className="container-custom">
        <div className="text-center mb-8">
          <p className="text-muted text-sm font-medium uppercase tracking-wider mb-4">
            Trusted by Growing Businesses
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {clients.map((client, index) => (
            <div 
              key={index}
              className="flex flex-col items-center justify-center p-4 rounded-lg hover:bg-secondary-50 transition-colors duration-200 group"
            >
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-200">
                {client.logo}
              </div>
              <div className="text-xs text-muted font-medium text-center">
                {client.name}
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <p className="text-sm text-muted">
            Join 50+ businesses saving 20+ hours per week with our automation solutions
          </p>
        </div>
      </div>
    </section>
  )
}

export default ClientLogos