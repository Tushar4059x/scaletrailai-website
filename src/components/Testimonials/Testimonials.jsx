import React from 'react'

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      title: "Operations Manager",
      company: "TechStart Inc",
      image: "👩‍💼", // Placeholder - replace with actual photo
      quote: "ScaleTrail AI automated our entire customer onboarding process. We went from 4 hours per customer to 15 minutes. The ROI was immediate.",
      metrics: "Saved 15 hours/week"
    },
    {
      name: "Mike Chen",
      title: "CEO",
      company: "GrowthCorp",
      image: "👨‍💻", // Placeholder - replace with actual photo
      quote: "The n8n workflows they built for our inventory management are incredible. No more stockouts, no more manual tracking. It just works.",
      metrics: "60% cost reduction"
    },
    {
      name: "Lisa Rodriguez",
      title: "Finance Director",
      company: "DataFlow Solutions",
      image: "👩‍💻", // Placeholder - replace with actual photo
      quote: "Our monthly reporting used to take 3 days. Now it's automated and ready in 30 minutes. ScaleTrail AI transformed our entire finance workflow.",
      metrics: "95% time savings"
    }
  ]

  return (
    <section className="section-padding bg-secondary-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="heading-primary mb-6">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
          <p className="text-xl text-body max-w-3xl mx-auto">
            Real results from real businesses. See how ScaleTrail AI has transformed operations 
            for companies just like yours.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-soft hover:shadow-medium transition-all duration-300 relative">
              {/* Quote Icon */}
              <div className="absolute -top-4 left-8">
                <div className="bg-primary-600 text-white p-3 rounded-full">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                  </svg>
                </div>
              </div>

              {/* Testimonial Content */}
              <div className="pt-8">
                <p className="text-body mb-6 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>

                {/* Metrics Badge */}
                <div className="inline-flex items-center bg-accent-100 text-accent-800 px-3 py-1 rounded-full text-sm font-medium mb-6">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  {testimonial.metrics}
                </div>

                {/* Client Info */}
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center text-2xl mr-4">
                    {testimonial.image}
                  </div>
                  <div>
                    <div className="font-semibold text-secondary-900">{testimonial.name}</div>
                    <div className="text-sm text-muted">{testimonial.title}</div>
                    <div className="text-sm text-primary-600 font-medium">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-body mb-6">
            Ready to join these successful businesses?
          </p>
          <button 
            onClick={() => document.getElementById('booking').scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary text-lg px-8 py-4"
          >
            Get Your Free Consultation
          </button>
        </div>
      </div>
    </section>
  )
}

export default Testimonials