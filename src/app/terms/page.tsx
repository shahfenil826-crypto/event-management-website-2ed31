import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <h1 className="font-display text-3xl font-semibold text-navy">Terms of Service</h1>
        <p className="mt-2 text-stone">Last updated: January 2025</p>
        <div className="mt-10 prose prose-stone max-w-none">
          <p className="text-charcoal">
            By using Lumière Events&#39; website and services, you agree to these terms. Please read them
            carefully.
          </p>
          <h2 className="font-display text-xl font-semibold text-navy mt-8">Services</h2>
          <p className="text-charcoal mt-2">
            We provide event planning, coordination, and related services as described in our
            packages and individual agreements. Specific terms are outlined in your contract.
          </p>
          <h2 className="font-display text-xl font-semibold text-navy mt-8">Payments & cancellation</h2>
          <p className="text-charcoal mt-2">
            Deposits and payment schedules are specified in your agreement. Cancellation policies
            vary by package and are communicated before booking.
          </p>
          <h2 className="font-display text-xl font-semibold text-navy mt-8">Contact</h2>
          <p className="text-charcoal mt-2">
            Questions? Contact us at hello@lumiere-events.com or through our contact page.
          </p>
        </div>
        <Link href="/" className="inline-block mt-10 text-gold hover:underline font-medium">
          ← Back to home
        </Link>
      </div>
    </div>
  );
}
