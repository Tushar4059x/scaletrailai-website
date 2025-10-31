# ScaleTrail AI - Business Automation Website

A professional, conversion-optimized website for ScaleTrail AI, showcasing business automation services using n8n workflows.

## 🚀 Features

- **Lead Generation Focused**: Optimized for converting visitors into consultation bookings
- **Professional Design**: Modern, minimalistic design that builds trust with small businesses
- **Responsive**: Perfect display on all devices (mobile, tablet, desktop)
- **Performance Optimized**: Fast loading times with code splitting and optimization
- **SEO Ready**: Proper meta tags, semantic HTML, and search engine optimization
- **Accessibility Compliant**: WCAG guidelines compliance with proper ARIA labels

## 🛠 Tech Stack

- **Frontend**: React 18 with Vite
- **Styling**: Tailwind CSS with custom design system
- **Forms**: React Hook Form for optimized form handling
- **Testing**: Vitest with React Testing Library
- **Build**: Optimized production builds with Terser minification

## 📦 Installation

```bash
# Clone the repository
git clone <repository-url>
cd scaletrail-website

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🧪 Testing

```bash
# Run tests
npm run test

# Run tests once
npm run test:run

# Run tests with coverage
npm run test:coverage
```

## 🚀 Deployment

### Netlify Deployment

1. Connect your repository to Netlify
2. Build settings are configured in `netlify.toml`
3. Or deploy manually:

```bash
npm run deploy:netlify
```

### Vercel Deployment

1. Connect your repository to Vercel
2. Build settings are configured in `vercel.json`
3. Or deploy manually:

```bash
npm run deploy:vercel
```

### Manual Deployment

```bash
# Build the project
npm run build

# Upload the `dist` folder to your hosting provider
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header/         # Navigation header
│   ├── Hero/           # Hero section with CTA
│   ├── Services/       # Services showcase
│   ├── BookingSection/ # Consultation booking form
│   ├── Contact/        # Contact information and form
│   └── Footer/         # Footer with links
├── hooks/              # Custom React hooks
│   ├── useForm.js      # Form handling hook
│   └── useResponsive.js # Responsive design hook
├── utils/              # Utility functions
│   └── performance.js  # Performance optimization utilities
├── test/               # Test files
└── App.jsx            # Main application component
```

## 🎨 Design System

The website uses a custom Tailwind CSS design system with:

- **Colors**: Professional blue primary, subtle gray secondary, green accent
- **Typography**: Inter font family with consistent hierarchy
- **Components**: Reusable button, card, and form styles
- **Animations**: Smooth transitions and micro-interactions

## 📊 Performance Features

- **Code Splitting**: Vendor chunks separated for better caching
- **Lazy Loading**: Images and components loaded on demand
- **Optimized Builds**: Minified CSS and JavaScript
- **Caching**: Proper cache headers for static assets
- **SEO**: Meta tags, structured data, and semantic HTML

## 🔧 Configuration

### Environment Variables

Create a `.env` file for environment-specific settings:

```env
VITE_API_URL=your-api-url
VITE_ANALYTICS_ID=your-analytics-id
```

### Customization

- **Colors**: Update `tailwind.config.js` for brand colors
- **Content**: Modify component files for business-specific content
- **Forms**: Update form endpoints in component files
- **SEO**: Update meta tags in `index.html`

## 📈 Analytics & Tracking

The website is ready for analytics integration:

- Google Analytics 4 compatible
- Form submission tracking
- Conversion goal tracking
- Performance monitoring

## 🔒 Security Features

- **Content Security Policy**: Configured headers
- **XSS Protection**: Security headers in place
- **Form Validation**: Client and server-side validation
- **HTTPS Ready**: Secure deployment configuration

## 📱 Mobile Optimization

- **Mobile-First Design**: Optimized for mobile devices
- **Touch Interactions**: Touch-friendly navigation and forms
- **Fast Loading**: Optimized for mobile networks
- **Responsive Images**: Properly sized images for all devices

## 🎯 Conversion Optimization

- **Clear CTAs**: Strategic call-to-action placement
- **Trust Indicators**: Social proof and credibility elements
- **Form Optimization**: Streamlined booking and contact forms
- **Performance**: Fast loading for better conversion rates

## 📞 Support

For questions about the website or ScaleTrail AI services:

- **Email**: workwithtushargulyani@gmail.com
- **Response Time**: Within 24 hours
- **Business Hours**: Monday-Friday, 9 AM - 6 PM PST

## 📄 License

This project is proprietary to ScaleTrail AI. All rights reserved.