import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import Hero from './Hero'

describe('Hero Component', () => {
  it('renders the main headline', () => {
    render(<Hero />)
    expect(screen.getByText(/Save.*20\+ Hours.*Per Week/)).toBeInTheDocument()
  })

  it('renders trust indicators', () => {
    render(<Hero />)
    expect(screen.getByText('Trusted by 50+ Small Businesses')).toBeInTheDocument()
    expect(screen.getByText('Save Time')).toBeInTheDocument()
    expect(screen.getByText('Reduce Costs')).toBeInTheDocument()
    expect(screen.getByText('Eliminate Errors')).toBeInTheDocument()
  })

  it('renders CTA buttons', () => {
    render(<Hero />)
    expect(screen.getByText('Book Free Consultation')).toBeInTheDocument()
    expect(screen.getByText('View Our Services')).toBeInTheDocument()
  })

  it('scrolls to booking section when CTA is clicked', () => {
    // Mock getElementById
    const mockElement = { scrollIntoView: vi.fn() }
    vi.spyOn(document, 'getElementById').mockReturnValue(mockElement)
    
    render(<Hero />)
    const ctaButton = screen.getByText('Book Free Consultation')
    fireEvent.click(ctaButton)
    
    expect(document.getElementById).toHaveBeenCalledWith('booking')
    expect(mockElement.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' })
  })
})