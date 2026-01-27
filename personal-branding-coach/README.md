# Personal Branding Coach Website - Shalini

A modern, professional website for Shalini, a personal branding coach specializing in LinkedIn optimization and career development.

## Features

- **Responsive Design**: Beautiful, mobile-first design that works on all devices
- **Modern UI**: Clean, professional interface with gradient accents and smooth animations
- **Comprehensive Sections**:
  - Hero section with clear call-to-action
  - Stats showcase
  - About section highlighting expertise
  - Detailed services offerings
  - Client testimonials
  - Contact form
  - Professional footer

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React** - UI library

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd personal-branding-coach
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
personal-branding-coach/
├── app/
│   ├── page.tsx          # Main homepage component
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── public/               # Static assets
├── tailwind.config.ts    # Tailwind configuration
├── next.config.ts        # Next.js configuration
└── package.json          # Dependencies
```

## Services Offered

1. **LinkedIn Profile Optimization** - Transform your LinkedIn presence
2. **Personal Branding Strategy** - Develop comprehensive brand strategy
3. **Content Strategy & Creation** - Build thought leadership
4. **Career Transition Coaching** - Navigate career changes
5. **Executive Presence Coaching** - Develop leadership brand
6. **Group Workshops & Training** - Team empowerment programs

## Customization

### Colors
The website uses a purple-to-blue gradient theme. To customize colors, edit the Tailwind classes in `app/page.tsx`:
- Primary gradient: `from-purple-600 to-blue-600`
- Background: `from-slate-50 to-slate-100`

### Content
All content is in `app/page.tsx`. Update text, stats, testimonials, and services directly in the component.

### Contact Form
The contact form currently shows an alert on submission. To integrate with a backend:
1. Replace the `handleSubmit` function in `app/page.tsx`
2. Add API endpoint in `app/api/contact/route.ts`
3. Connect to email service (SendGrid, Resend, etc.)

## Performance

- Static generation for optimal performance
- Optimized images and assets
- Minimal JavaScript bundle
- Fast page loads

## License

This project is created for Shalini's personal branding coaching business.

## Contact

For questions or support, contact: contact@shalini-coaching.com
