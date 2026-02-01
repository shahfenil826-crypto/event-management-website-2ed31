# Lumière Events — Event Management Website

A professional, modern event management website for **wedding** and **corporate** event planning. Built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **Booking & inquiry forms** — User-friendly forms with simulated automated responses
- **Online scheduling** — Consultation and event calendar with Google/Outlook sync UI
- **Payments** — Checkout flow for deposits/invoices (demo form; add Stripe when you have an API key)
- **E-signature & invoices** — Contract signing and invoice management in client portal
- **Portfolio gallery** — Past weddings and corporate events
- **Client dashboard** — Timeline, documents, messages, payments, vendors
- **Event calendar** — Schedule management with calendar sync options
- **Vendor management** — Vendor list, assignments, documents, communication
- **Testimonials** — Reviews slider for social proof
- **Pricing tables** — Service packages with customization options
- **Contact & chat** — Contact forms, chat widget, quick communication
- **Mobile-first, SEO-friendly** — Fast, responsive, optimized for conversions

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- npm or yarn

### Install and run

```bash
cd event-management-website
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
npm run build
npm start
```

## Environment variables

Create `.env.local` for local development (optional):

```env
# Base URL for sitemap & Open Graph (default: https://lumiere-events.com)
NEXT_PUBLIC_SITE_URL=https://yoursite.com
```

## Project structure

```
src/
├── app/              # Next.js App Router pages
│   ├── book/         # Booking & inquiry
│   ├── contact/      # Contact form
│   ├── dashboard/    # Client portal (timeline, documents, messages, payments, vendors)
│   ├── portfolio/    # Gallery
│   ├── pricing/      # Packages & pricing
│   ├── schedule/     # Event calendar
│   └── ...
├── components/       # React components
│   ├── booking/
│   ├── contact/
│   ├── dashboard/
│   ├── home/
│   ├── layout/
│   └── ...
└── ...
```

## Customization

- **Branding** — Update "Lumière Events", colors in `tailwind.config.ts`, and fonts in `layout.tsx`
- **Content** — Edit copy in each page and component
- **Images** — Replace Unsplash URLs in portfolio/home with your own (or keep Unsplash)
- **Stripe** — Add `@stripe/stripe-js` and `@stripe/react-stripe-js`, then implement a backend PaymentIntent API and use Stripe Elements in the checkout page for real payments
- **Calendar sync** — Integrate Google Calendar / Outlook APIs for real .ics or sync

## License

MIT.
