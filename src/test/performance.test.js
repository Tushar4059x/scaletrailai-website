import { describe, it, expect, vi } from 'vitest'
import { debounce, throttle, smoothScrollTo } from '../utils/performance'

describe('Performance Utilities', () => {
  it('debounce function works correctly', async () => {
    const mockFn = vi.fn()
    const debouncedFn = debounce(mockFn, 100)
    
    // Call multiple times quickly
    debouncedFn()
    debouncedFn()
    debouncedFn()
    
    // Should not have been called yet
    expect(mockFn).not.toHaveBeenCalled()
    
    // Wait for debounce delay
    await new Promise(resolve => setTimeout(resolve, 150))
    
    // Should have been called once
    expect(mockFn).toHaveBeenCalledTimes(1)
  })

  it('throttle function works correctly', () => {
    const mockFn = vi.fn()
    const throttledFn = throttle(mockFn, 100)
    
    // Call multiple times quickly
    throttledFn()
    throttledFn()
    throttledFn()
    
    // Should have been called once immediately
    expect(mockFn).toHaveBeenCalledTimes(1)
  })

  it('smoothScrollTo function calls scrollTo', () => {
    const mockElement = {
      getBoundingClientRect: vi.fn(() => ({ top: 100 }))
    }
    
    vi.spyOn(document, 'getElementById').mockReturnValue(mockElement)
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
    
    Object.defineProperty(window, 'pageYOffset', {
      value: 50,
      writable: true
    })
    
    smoothScrollTo('test-section', 20)
    
    expect(document.getElementById).toHaveBeenCalledWith('test-section')
    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 130, // 100 + 50 - 20
      behavior: 'smooth'
    })
  })

  it('smoothScrollTo handles missing element gracefully', () => {
    vi.spyOn(document, 'getElementById').mockReturnValue(null)
    
    // Should not throw error
    expect(() => smoothScrollTo('non-existent')).not.toThrow()
  })
})