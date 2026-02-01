import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Outfit } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ChatWidget } from '@/components/chat/ChatWidget';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://lumiere-events.com'),
  title: {
    default: 'Lumière Events | Wedding & Corporate Event Planning',
    template: '%s | Lumière Events',
  },
  description:
    'Professional event management for weddings and corporate events. Book consultations, manage timelines, and create unforgettable experiences. Premium planning, seamless execution.',
  keywords: ['event planning', 'wedding planner', 'corporate events', 'event management', 'consultation'],
  openGraph: {
    title: 'Lumière Events | Wedding & Corporate Event Planning',
    description: 'Professional event management for weddings and corporate events.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1A2332',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${outfit.variable}`}>
      <body className="min-h-screen flex flex-col">
        <a
          href="#main"
          className="absolute -top-12 left-4 z-[100] px-4 py-2 bg-navy text-cream rounded-lg transition-[top] duration-200 focus:top-4 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
