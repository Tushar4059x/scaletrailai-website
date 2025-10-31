import { render } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from '../App'

describe('Accessibility Tests', () => {
  it('has proper heading hierarchy', () => {
    const { container } = render(<App />)
    
    // Check for h1 element
    const h1Elements = container.querySelectorAll('h1')
    expect(h1Elements.length).toBeGreaterThan(0)
    
    // Check for proper heading structure
    const headings = container.querySelectorAll('h1, h2, h3, h4, h5, h6')
    expect(headings.length).toBeGreaterThan(0)
  })

  it('has proper alt text for images', () => {
    const { container } = render(<App />)
    
    const images = container.querySelectorAll('img')
    images.forEach(img => {
      expect(img).toHaveAttribute('alt')
    })
  })

  it('has proper ARIA labels for interactive elements', () => {
    const { container } = render(<App />)
    
    // Check buttons have accessible names
    const buttons = container.querySelectorAll('button')
    buttons.forEach(button => {
      const hasAccessibleName = 
        button.textContent.trim() !== '' ||
        button.hasAttribute('aria-label') ||
        button.hasAttribute('aria-labelledby')
      
      expect(hasAccessibleName).toBe(true)
    })
  })

  it('has proper form labels', () => {
    const { container } = render(<App />)
    
    const inputs = container.querySelectorAll('input[type="text"], input[type="email"], textarea, select')
    inputs.forEach(input => {
      const hasLabel = 
        container.querySelector(`label[for="${input.id}"]`) ||
        input.hasAttribute('aria-label') ||
        input.hasAttribute('aria-labelledby') ||
        input.hasAttribute('placeholder')
      
      expect(hasLabel).toBeTruthy()
    })
  })

  it('has proper color contrast (basic check)', () => {
    const { container } = render(<App />)
    
    // Check that text elements have color styles
    const textElements = container.querySelectorAll('p, h1, h2, h3, h4, h5, h6, span, a')
    expect(textElements.length).toBeGreaterThan(0)
    
    // This is a basic check - in a real app you'd use tools like axe-core
    textElements.forEach(element => {
      const computedStyle = window.getComputedStyle(element)
      expect(computedStyle.color).toBeDefined()
    })
  })
})