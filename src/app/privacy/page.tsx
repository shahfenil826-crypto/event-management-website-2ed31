import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <h1 className="font-display text-3xl font-semibold text-navy">Privacy Policy</h1>
        <p className="mt-2 text-stone">Last updated: January 2025</p>
        <div className="mt-10 prose prose-stone max-w-none">
          <p className="text-charcoal">
            Lumière Events (&quot;we&quot;) respects your privacy. This policy describes how we collect, use,
            and protect your information when you use our website and services.
          </p>
          <h2 className="font-display text-xl font-semibold text-navy mt-8">Information we collect</h2>
          <p className="text-charcoal mt-2">
            We collect information you provide directly (name, email, phone, event details) when you
            book a consultation, fill out forms, or contact us. We also collect usage data to improve
            our site.
          </p>
          <h2 className="font-display text-xl font-semibold text-navy mt-8">How we use it</h2>
          <p className="text-charcoal mt-2">
            We use your information to provide event planning services, send confirmations and
            updates, process payments, and respond to inquiries. We do not sell your data to third
            parties.
          </p>
          <h2 className="font-display text-xl font-semibold text-navy mt-8">Security</h2>
          <p className="text-charcoal mt-2">
            We use industry-standard measures to protect your data. Payments are processed securely;
            we do not store full card numbers.
          </p>
        </div>
        <Link href="/" className="inline-block mt-10 text-gold hover:underline font-medium">
          ← Back to home
        </Link>
      </div>
    </div>
  );
}
