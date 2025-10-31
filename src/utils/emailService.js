import emailjs from '@emailjs/browser'

// EmailJS configuration
const EMAILJS_SERVICE_ID = 'service_scaletrail' // You'll need to replace this
const EMAILJS_TEMPLATE_ID = 'template_contact' // You'll need to replace this
const EMAILJS_PUBLIC_KEY = 'your_public_key' // You'll need to replace this

// Initialize EmailJS
emailjs.init(EMAILJS_PUBLIC_KEY)

/**
 * Send contact form email
 */
export const sendContactEmail = async (formData) => {
  try {
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      company: formData.company || 'Not specified',
      message: formData.message,
      automation_needs: formData.automationNeeds?.join(', ') || 'Not specified',
      to_email: 'workwithtushargulyani@gmail.com',
      reply_to: formData.email,
    }

    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams
    )

    if (response.status === 200) {
      return { success: true, message: 'Email sent successfully!' }
    } else {
      throw new Error('Failed to send email')
    }
  } catch (error) {
    console.error('EmailJS Error:', error)
    return { 
      success: false, 
      message: 'Failed to send email. Please try again or contact us directly at workwithtushargulyani@gmail.com' 
    }
  }
}

/**
 * Send booking form email
 */
export const sendBookingEmail = async (formData) => {
  try {
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      company: formData.company,
      phone: formData.phone || 'Not provided',
      business_size: formData.businessSize,
      current_processes: formData.currentProcesses,
      automation_goals: formData.automationGoals,
      preferred_time: formData.preferredTime,
      to_email: 'workwithtushargulyani@gmail.com',
      reply_to: formData.email,
      subject: 'New Consultation Booking Request',
    }

    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      'template_booking', // Different template for booking
      templateParams
    )

    if (response.status === 200) {
      return { success: true, message: 'Booking request sent successfully!' }
    } else {
      throw new Error('Failed to send booking request')
    }
  } catch (error) {
    console.error('EmailJS Booking Error:', error)
    return { 
      success: false, 
      message: 'Failed to send booking request. Please try again or contact us directly at workwithtushargulyani@gmail.com' 
    }
  }
}

/**
 * Fallback email function using mailto (opens user's email client)
 */
export const sendFallbackEmail = (formData, type = 'contact') => {
  const subject = type === 'booking' 
    ? 'Consultation Booking Request - ScaleTrail AI'
    : 'Contact Form Inquiry - ScaleTrail AI'
  
  let body = `Name: ${formData.name}\n`
  body += `Email: ${formData.email}\n`
  
  if (formData.company) {
    body += `Company: ${formData.company}\n`
  }
  
  if (type === 'booking') {
    body += `Phone: ${formData.phone || 'Not provided'}\n`
    body += `Business Size: ${formData.businessSize}\n`
    body += `Current Processes: ${formData.currentProcesses}\n`
    body += `Automation Goals: ${formData.automationGoals}\n`
    body += `Preferred Time: ${formData.preferredTime}\n`
  } else {
    if (formData.automationNeeds?.length > 0) {
      body += `Automation Needs: ${formData.automationNeeds.join(', ')}\n`
    }
    body += `Message: ${formData.message}\n`
  }
  
  const mailtoLink = `mailto:workwithtushargulyani@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  window.open(mailtoLink, '_blank')
  
  return { success: true, message: 'Email client opened. Please send the email from your email application.' }
}