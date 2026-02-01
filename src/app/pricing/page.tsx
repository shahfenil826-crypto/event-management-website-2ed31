import { Metadata } from 'next';
import Link from 'next/link';
import { Check } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Packages & Pricing',
  description: 'Transparent pricing for wedding and corporate event planning. Customize your package.',
};

const packages = [
  {
    name: 'Consultation',
    price: 'Free',
    period: '30-min session',
    description: 'Discuss your vision and get personalized recommendations.',
    features: ['Strategy call', 'Venue & vendor tips', 'Custom quote'],
    cta: 'Book now',
    href: '/book',
    popular: false,
  },
  {
    name: 'Partial Planning',
    price: '$2,500',
    period: 'starting',
    description: 'Ideal if you’ve started planning and need expert support.',
    features: ['Vendor curation', 'Timeline & checklist', '3 planning meetings', 'Month-of coordination'],
    cta: 'Get started',
    href: '/book',
    popular: true,
  },
  {
    name: 'Full Planning',
    price: '$6,000',
    period: 'starting',
    description: 'End-to-end planning from concept to execution.',
    features: ['Everything in Partial', 'Unlimited meetings', 'Design & décor', 'Day-of coordination', 'Vendor management'],
    cta: 'Get started',
    href: '/book',
    popular: false,
  },
];

const corporate = [
  { name: 'Half-day event', price: '$1,500', desc: 'Meetings, workshops, small gatherings' },
  { name: 'Full-day conference', price: '$4,000', desc: 'Multi-session, 50–200 attendees' },
  { name: 'Gala / premium', price: 'Custom', desc: 'Galas, product launches, large-scale' },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-navy">
            Packages & Pricing
          </h1>
          <p className="mt-4 text-stone text-lg">
            Transparent pricing with options to customize. All packages can be tailored to your needs.
          </p>
        </div>

        <section className="mb-20">
          <h2 className="font-display text-2xl font-semibold text-navy text-center mb-10">
            Wedding planning
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`relative rounded-2xl p-8 border-2 transition-all ${
                  pkg.popular
                    ? 'border-gold bg-white shadow-lg scale-[1.02]'
                    : 'border-sand bg-white hover:border-stone'
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gold text-charcoal text-xs font-semibold rounded-full">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display text-xl font-semibold text-navy">{pkg.name}</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-navy">{pkg.price}</span>
                  <span className="text-stone text-sm">{pkg.period}</span>
                </div>
                <p className="mt-3 text-stone text-sm">{pkg.description}</p>
                <ul className="mt-6 space-y-3">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-charcoal">
                      <Check className="w-4 h-4 text-gold shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={pkg.href}
                  className={`mt-8 block w-full text-center px-6 py-3 rounded-lg font-medium transition-colors ${
                    pkg.popular
                      ? 'bg-gold text-charcoal hover:bg-amber-600 hover:text-cream'
                      : 'border-2 border-navy text-navy hover:bg-navy hover:text-cream'
                  }`}
                >
                  {pkg.cta}
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-navy text-center mb-10">
            Corporate events
          </h2>
          <div className="max-w-2xl mx-auto space-y-4">
            {corporate.map((c) => (
              <div
                key={c.name}
                className="flex flex-col sm:flex-row sm:items-center gap-4 p-6 bg-white rounded-2xl border border-sand"
              >
                <div className="flex-1">
                  <h3 className="font-display font-semibold text-navy">{c.name}</h3>
                  <p className="text-stone text-sm mt-1">{c.desc}</p>
                </div>
                <div className="sm:text-right">
                  <span className="text-xl font-bold text-navy">{c.price}</span>
                  {c.price !== 'Custom' && <span className="text-stone text-sm"> starting</span>}
                </div>
                <Link
                  href="/book"
                  className="px-5 py-2.5 rounded-lg bg-navy text-cream text-sm font-medium hover:bg-charcoal text-center"
                >
                  Inquire
                </Link>
              </div>
            ))}
          </div>
        </section>

        <div className="text-center mt-16">
          <p className="text-stone mb-4">Not sure which package fits? Book a free consultation.</p>
          <Link
            href="/book"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-navy text-cream font-medium hover:bg-charcoal transition-colors"
          >
            Book free consultation
          </Link>
        </div>
      </div>
    </div>
  );
}
