import { Metadata } from 'next';
import { BookForm } from '@/components/booking/BookForm';
import { CalendarSync } from '@/components/booking/CalendarSync';

export const metadata: Metadata = {
  title: 'Book a Consultation',
  description: 'Schedule a free 30-minute consultation for your wedding or corporate event. Choose a time that works for you.',
};

export default function BookPage() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="text-center mb-12">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-navy">
            Book a Free Consultation
          </h1>
          <p className="mt-4 text-stone text-lg max-w-2xl mx-auto">
            Tell us about your event and pick a time. We&apos;ll send a confirmation and prep notes—no commitment required.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3">
            <BookForm />
          </div>
          <div className="lg:col-span-2">
            <div className="sticky top-24 space-y-6">
              <CalendarSync />
              <div className="rounded-2xl bg-sand/50 p-6">
                <h3 className="font-display text-lg font-semibold text-navy mb-2">What to expect</h3>
                <ul className="space-y-2 text-sm text-stone">
                  <li>• 30-minute video or phone call</li>
                  <li>• We review your vision, date, and budget</li>
                  <li>• Custom quote and next steps</li>
                  <li>• Optional: sync to your calendar</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
