// Performance utilities for the ScaleTrail AI website

/**
 * Lazy load images when they come into viewport
 */
export const lazyLoadImage = (imageElement) => {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target
        img.src = img.dataset.src
        img.classList.remove('lazy')
        imageObserver.unobserve(img)
      }
    })
  })
  
  imageObserver.observe(imageElement)
}

/**
 * Debounce function for performance optimization
 */
export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

/**
 * Throttle function for scroll events
 */
export const throttle = (func, limit) => {
  let inThrottle
  return function() {
    const args = arguments
    const context = this
    if (!inThrottle) {
      func.apply(context, args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

/**
 * Preload critical resources
 */
export const preloadCriticalResources = () => {
  // Preload Google Fonts
  const fontLink = document.createElement('link')
  fontLink.rel = 'preload'
  fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap'
  fontLink.as = 'style'
  fontLink.onload = function() {
    this.onload = null
    this.rel = 'stylesheet'
  }
  document.head.appendChild(fontLink)
}

/**
 * Optimize form submissions
 */
export const optimizeFormSubmission = async (formData, endpoint) => {
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    })
    
    if (!response.ok) {
      throw new Error('Network response was not ok')
    }
    
    return await response.json()
  } catch (error) {
    console.error('Form submission error:', error)
    throw error
  }
}

/**
 * Check if device is mobile
 */
export const isMobile = () => {
  return window.innerWidth <= 768
}

/**
 * Smooth scroll with performance optimization
 */
export const smoothScrollTo = (elementId, offset = 0) => {
  const element = document.getElementById(elementId)
  if (element) {
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
    const offsetPosition = elementPosition - offset
    
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    })
  }
}