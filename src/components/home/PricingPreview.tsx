import Link from 'next/link';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';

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

export function PricingPreview() {
  return (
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
          <div className="mt-8">
            <Button
              href={pkg.href}
              variant={pkg.popular ? 'secondary' : 'outline'}
              size="md"
              className="w-full"
            >
              {pkg.cta}
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
