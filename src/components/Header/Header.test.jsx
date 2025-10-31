import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import Header from './Header'

// Mock the hooks
vi.mock('../../hooks/useResponsive', () => ({
  useResponsive: () => ({
    isMobile: false
  })
}))

vi.mock('../../utils/performance', () => ({
  smoothScrollTo: vi.fn()
}))

describe('Header Component', () => {
  it('renders the ScaleTrail AI brand', () => {
    render(<Header />)
    expect(screen.getByText('ScaleTrail AI')).toBeInTheDocument()
  })

  it('renders navigation links', () => {
    render(<Header />)
    expect(screen.getByText('Services')).toBeInTheDocument()
    expect(screen.getByText('Book Consultation')).toBeInTheDocument()
    expect(screen.getByText('Contact')).toBeInTheDocument()
  })

  it('renders Get Started button', () => {
    render(<Header />)
    expect(screen.getByText('Get Started')).toBeInTheDocument()
  })

  it('opens mobile menu when hamburger is clicked', () => {
    // Mock mobile view
    vi.doMock('../../hooks/useResponsive', () => ({
      useResponsive: () => ({
        isMobile: true
      })
    }))
    
    render(<Header />)
    const hamburgerButton = screen.getByLabelText('Toggle menu')
    fireEvent.click(hamburgerButton)
    
    // Check if mobile menu items are visible
    const mobileMenuItems = screen.getAllByText('Services')
    expect(mobileMenuItems.length).toBeGreaterThan(1) // Desktop + mobile
  })
})