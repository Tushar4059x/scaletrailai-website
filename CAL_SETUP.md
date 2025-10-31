# Cal.com Setup Guide for ScaleTrail AI

## Quick Setup (10 minutes)

### 1. Create Cal.com Account
1. Go to [Cal.com](https://cal.com/)
2. Sign up with your Google account (workwithtushargulyani@gmail.com)
3. This will automatically connect your Google Calendar

### 2. Create Event Type
1. In Cal.com dashboard, go to "Event Types"
2. Click "New Event Type"
3. Configure your consultation:
   - **Event Name**: "Free Business Automation Consultation"
   - **URL**: `30min` (this creates cal.com/tushargulyani/30min)
   - **Duration**: 30 minutes
   - **Description**: 
   ```
   Free 30-minute consultation to discuss how ScaleTrail AI can automate your business processes using n8n workflows.
   
   What we'll cover:
   • Analysis of your current manual processes
   • ROI calculation for automation opportunities
   • Custom automation strategy for your business
   • Next steps if you decide to proceed
   
   This consultation is completely free with no obligations.
   ```

### 3. Configure Meeting Settings
1. **Location**: Google Meet (automatically creates meeting links)
2. **Availability**: Set your preferred meeting hours
3. **Buffer Time**: 5-10 minutes between meetings
4. **Advance Notice**: At least 2 hours
5. **Date Range**: How far in advance people can book

### 4. Customize Booking Page
1. **Questions for Invitees**: Add these custom fields:
   - Company Name (required)
   - Business Size (dropdown: 1-5, 6-25, 26-100+ employees)
   - Current Manual Processes (text area)
   - Automation Goals (text area)
   - Phone Number (optional)

2. **Confirmation Settings**:
   - Send confirmation email to both parties
   - Include Google Meet link
   - Add calendar event automatically

### 5. Update Website Configuration
The website is already configured to use `tushargulyani/30min`. If you chose a different URL, update:

In `src/components/BookingSection/BookingSection.jsx`, change:
```javascript
data-cal-link="tushargulyani/30min"
```
to your actual Cal.com username and event URL.

### 6. Test the Integration
1. Build and run your website: `npm run build && npm run preview`
2. Click "Schedule Free Consultation"
3. Test booking a meeting with yourself
4. Verify you receive the Google Meet link and calendar invite

## Advanced Configuration

### Email Templates
Customize the confirmation emails in Cal.com:
1. Go to Settings → Email Templates
2. Customize the booking confirmation email
3. Include your branding and what to expect

### Integrations
Cal.com can integrate with:
- **CRM Systems**: Automatically create leads
- **Slack/Discord**: Get notifications of new bookings
- **Zapier**: Connect to other tools
- **Analytics**: Track booking conversion rates

### Branding
1. Upload your ScaleTrail AI logo
2. Customize colors to match your website
3. Add custom CSS if needed

## Fallback Options

If Cal.com doesn't work immediately:
1. The website includes a direct link to cal.com/tushargulyani/30min
2. Users can always book directly on Cal.com
3. The contact form is still available as backup

## Free vs Paid Plans

**Free Plan Includes:**
- Unlimited event types
- Google Calendar integration
- Basic customization
- Email notifications

**Paid Plans Add:**
- Advanced integrations
- Custom branding
- Analytics
- Team features

The free plan is perfect to start with!

## Support

If you need help:
1. Cal.com has excellent documentation
2. Their support team is responsive
3. The booking system will work even if the embed doesn't load perfectly

Your consultation booking system is now professional and automated! 🚀