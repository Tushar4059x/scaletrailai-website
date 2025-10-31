# Calendly Setup Guide (Easier Alternative to Cal.com)

## Why Calendly?
- **Easier Setup**: Works in 5 minutes
- **Reliable Embedding**: Better embed support
- **Google Meet Integration**: Automatic video links
- **Professional**: Used by millions of businesses

## Quick Setup (5 minutes)

### 1. Create Calendly Account
1. Go to [Calendly.com](https://calendly.com/)
2. Sign up with your Google account (workwithtushargulyani@gmail.com)
3. This automatically connects your Google Calendar

### 2. Create Event Type
1. Click "Create" → "Event Type"
2. Choose "One-on-One"
3. Configure:
   - **Event Name**: "Free Business Automation Consultation"
   - **URL**: `30min` (creates calendly.com/tushargulyani/30min)
   - **Duration**: 30 minutes
   - **Description**:
   ```
   Free 30-minute consultation to discover how ScaleTrail AI can automate your business processes.
   
   What we'll cover:
   • Analysis of your current manual processes
   • ROI calculation for automation opportunities  
   • Custom automation strategy for your business
   • Next steps if you decide to proceed
   
   This consultation is completely free with no obligations.
   ```

### 3. Configure Settings
1. **Location**: Google Meet (auto-generates meeting links)
2. **Availability**: Set your working hours
3. **Buffer Time**: 15 minutes between meetings
4. **Advance Notice**: 2 hours minimum
5. **Date Range**: 60 days in advance

### 4. Add Custom Questions
1. Go to your event → "Questions"
2. Add these fields:
   - Company Name (required)
   - Business Size (dropdown: 1-5, 6-25, 26-100+ employees)  
   - Current Manual Processes (paragraph text)
   - Automation Goals (paragraph text)
   - Phone Number (optional)

### 5. Customize Confirmation
1. **Email Confirmations**: Enable for both parties
2. **Calendar Invites**: Auto-add to Google Calendar
3. **Reminder Emails**: 24 hours and 1 hour before

### 6. Update Website
The website is already configured for `calendly.com/tushargulyani/30min`.

If you use a different URL, update the link in:
`src/components/BookingSection/BookingSection.jsx`

### 7. Test Everything
1. Visit your Calendly link: `calendly.com/tushargulyani/30min`
2. Book a test appointment
3. Verify you get the Google Meet link
4. Check that it appears in your Google Calendar

## Embed Options

### Option 1: Direct Link (Current)
- Users click and go to Calendly page
- Most reliable method
- Professional appearance

### Option 2: Inline Embed (Advanced)
If you want to embed Calendly directly in your website:

```javascript
// Add to BookingSection component
useEffect(() => {
  const script = document.createElement('script')
  script.src = 'https://assets.calendly.com/assets/external/widget.js'
  script.async = true
  document.body.appendChild(script)
}, [])

// Replace the calendar div with:
<div 
  className="calendly-inline-widget" 
  data-url="https://calendly.com/tushargulyani/30min"
  style={{ minWidth: '320px', height: '630px' }}
></div>
```

## Free vs Paid Plans

**Free Plan** (Perfect for starting):
- 1 event type
- Google Calendar integration
- Basic customization
- Unlimited bookings

**Paid Plans** add:
- Multiple event types
- Advanced integrations
- Team features
- Analytics

## Benefits Over Cal.com

1. **Easier Setup**: No technical configuration needed
2. **Better Reliability**: More stable embed system
3. **Proven Platform**: Used by millions of businesses
4. **Better Support**: Extensive documentation and help

## Your Current Setup

The website now offers multiple booking options:
1. **Calendly Link**: Direct booking (most reliable)
2. **Cal.com Link**: Alternative option
3. **Email Booking**: Fallback method

This ensures every visitor can book a consultation regardless of their preference!

## Next Steps

1. **Set up Calendly account** (5 minutes)
2. **Test the booking flow**
3. **Customize your availability**
4. **Start receiving bookings!**

Your professional booking system is ready to generate leads! 🚀