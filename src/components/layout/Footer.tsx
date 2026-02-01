import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = {
  services: [
    { href: '/#services', label: 'Wedding Planning' },
    { href: '/#services', label: 'Corporate Events' },
    { href: '/pricing', label: 'Packages & Pricing' },
    { href: '/book', label: 'Book Consultation' },
  ],
  company: [
    { href: '/#portfolio', label: 'Portfolio' },
    { href: '/#testimonials', label: 'Reviews' },
    { href: '/schedule', label: 'Calendar' },
    { href: '/dashboard', label: 'Client Portal' },
    { href: '/contact', label: 'Contact' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-navy text-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div className="lg:col-span-1">
            <Link href="/" className="font-display text-2xl font-semibold text-cream">
              Lumière Events
            </Link>
            <p className="mt-3 text-sm text-cream/80 max-w-xs">
              Elegant wedding and corporate event planning. We turn your vision into unforgettable experiences.
            </p>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-gold mb-4">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map(({ href, label }) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-cream/80 hover:text-gold transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-gold mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map(({ href, label }) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-cream/80 hover:text-gold transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-gold mb-4">Get in Touch</h3>
            <ul className="space-y-3 text-sm text-cream/80">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <a href="mailto:hello@lumiere-events.com" className="hover:text-gold transition-colors">
                  hello@lumiere-events.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a href="tel:+15551234567" className="hover:text-gold transition-colors">
                  +1 (555) 123-4567
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>123 Event Boulevard, Suite 400<br />Your City, ST 12345</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-cream/20 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-cream/60">
            © {new Date().getFullYear()} Lumière Events. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="/privacy" className="text-cream/60 hover:text-gold transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-cream/60 hover:text-gold transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
