import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import BookingSection from './BookingSection'

describe('BookingSection Component', () => {
  it('renders the main heading', () => {
    render(<BookingSection />)
    expect(screen.getByText(/Ready to.*Transform.*Your Business/)).toBeInTheDocument()
  })

  it('shows booking form when CTA is clicked', async () => {
    const user = userEvent.setup()
    render(<BookingSection />)
    
    const ctaButton = screen.getByText('Schedule Free Consultation')
    await user.click(ctaButton)
    
    expect(screen.getByText('Book Your Free Consultation')).toBeInTheDocument()
  })

  it('validates required fields', async () => {
    const user = userEvent.setup()
    render(<BookingSection />)
    
    // Open form
    const ctaButton = screen.getByText('Schedule Free Consultation')
    await user.click(ctaButton)
    
    // Try to submit without filling required fields
    const submitButton = screen.getByText('Schedule My Free Consultation')
    await user.click(submitButton)
    
    // Form should not submit (no success message)
    expect(screen.queryByText(/Thank you/)).not.toBeInTheDocument()
  })

  it('submits form with valid data', async () => {
    const user = userEvent.setup()
    
    // Mock alert
    vi.spyOn(window, 'alert').mockImplementation(() => {})
    
    render(<BookingSection />)
    
    // Open form
    const ctaButton = screen.getByText('Schedule Free Consultation')
    await user.click(ctaButton)
    
    // Fill out form
    await user.type(screen.getByPlaceholderText('John Smith'), 'Test User')
    await user.type(screen.getByPlaceholderText('john@company.com'), 'test@example.com')
    await user.type(screen.getByPlaceholderText('Your Company Inc.'), 'Test Company')
    await user.selectOptions(screen.getByDisplayValue('Select your business size'), '1-5 employees')
    await user.type(screen.getByPlaceholderText(/Describe the repetitive tasks/), 'Data entry tasks')
    await user.type(screen.getByPlaceholderText(/What would you like to achieve/), 'Save time')
    await user.selectOptions(screen.getByDisplayValue('Select your preferred time'), 'Morning (9:00 AM - 12:00 PM)')
    
    // Submit form
    const submitButton = screen.getByText('Schedule My Free Consultation')
    await user.click(submitButton)
    
    // Wait for submission
    await waitFor(() => {
      expect(window.alert).toHaveBeenCalledWith(expect.stringContaining('Thank you'))
    }, { timeout: 2000 })
  })
})