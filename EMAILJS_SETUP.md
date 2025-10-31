# EmailJS Setup Guide for ScaleTrail AI Website

## Quick Setup (5 minutes)

### 1. Create EmailJS Account
1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

### 2. Create Email Service
1. In EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose "Gmail" (recommended)
4. Connect your Gmail account (workwithtushargulyani@gmail.com)
5. Note the **Service ID** (e.g., `service_abc123`)

### 3. Create Email Templates

#### Contact Form Template
1. Go to "Email Templates" → "Create New Template"
2. Template ID: `template_contact`
3. Subject: `New Contact Form Inquiry - ScaleTrail AI`
4. Content:
```
New contact form submission from ScaleTrail AI website:

Name: {{from_name}}
Email: {{from_email}}
Company: {{company}}
Automation Needs: {{automation_needs}}

Message:
{{message}}

---
Reply to: {{reply_to}}
```

#### Booking Form Template
1. Create another template with ID: `template_booking`
2. Subject: `New Consultation Booking Request - ScaleTrail AI`
3. Content:
```
New consultation booking request:

Name: {{from_name}}
Email: {{from_email}}
Company: {{company}}
Phone: {{phone}}
Business Size: {{business_size}}

Current Processes:
{{current_processes}}

Automation Goals:
{{automation_goals}}

Preferred Time: {{preferred_time}}

---
Reply to: {{reply_to}}
```

### 4. Get Public Key
1. Go to "Account" → "General"
2. Copy your **Public Key** (e.g., `user_abc123xyz`)

### 5. Update Configuration
Edit `src/utils/emailService.js` and replace:
```javascript
const EMAILJS_SERVICE_ID = 'your_service_id_here'
const EMAILJS_TEMPLATE_ID = 'template_contact'
const EMAILJS_PUBLIC_KEY = 'your_public_key_here'
```

### 6. Test the Forms
1. Build and run your website: `npm run build && npm run preview`
2. Fill out the contact form
3. Check your Gmail for the email
4. Test the booking form as well

## Fallback System
If EmailJS fails, the forms will automatically open the user's email client with a pre-filled email to workwithtushargulyani@gmail.com.

## Free Tier Limits
- 200 emails/month (free tier)
- Upgrade to paid plan if you need more

## Alternative: Netlify Forms (if deploying to Netlify)
If you deploy to Netlify, you can also use Netlify Forms as a backup by adding `netlify` attribute to your forms.

## Support
If you need help setting this up, the forms will still work using the mailto fallback system.