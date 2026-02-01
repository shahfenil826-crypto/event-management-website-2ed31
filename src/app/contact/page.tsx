import { Metadata } from 'next';
import { ContactForm } from '@/components/contact/ContactForm';
import { Mail, Phone, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch for weddings, corporate events, and consultations. We respond within 24 hours.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          <div className="lg:col-span-2">
            <h1 className="font-display text-3xl md:text-4xl font-semibold text-navy">
              Get in Touch
            </h1>
            <p className="mt-4 text-stone text-lg">
              Have a question or ready to start planning? Reach out—we typically respond within 24 hours.
            </p>
            <div className="mt-10 space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-sand/60 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="font-medium text-navy">Email</p>
                  <a href="mailto:hello@lumiere-events.com" className="text-stone hover:text-gold transition-colors">
                    hello@lumiere-events.com
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-sand/60 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="font-medium text-navy">Phone</p>
                  <a href="tel:+15551234567" className="text-stone hover:text-gold transition-colors">
                    +1 (555) 123-4567
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-sand/60 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="font-medium text-navy">Office</p>
                  <p className="text-stone">
                    123 Event Boulevard, Suite 400<br />
                    Your City, ST 12345
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
