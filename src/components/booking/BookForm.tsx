'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/Button';
import { CheckCircle, Loader2 } from 'lucide-react';

type FormData = {
  name: string;
  email: string;
  phone: string;
  eventType: 'wedding' | 'corporate' | 'other';
  eventDate: string;
  guestCount: string;
  message: string;
  preferredDate: string;
  preferredTime: string;
};

export function BookForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 1200)); // Simulate API call
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl border border-sand p-8 md:p-12 text-center animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-sage/20 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-sage" />
        </div>
        <h2 className="font-display text-2xl font-semibold text-navy">Request received</h2>
        <p className="mt-3 text-stone max-w-md mx-auto">
          We&apos;ve sent a confirmation to your email with calendar options. You&apos;ll get an automated response
          within a few minutes—our team will follow up within 24 hours to confirm your consultation slot.
        </p>
        <Button href="/" className="mt-8" variant="outline">
          Back to Home
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="bg-white rounded-2xl border border-sand p-6 md:p-8 shadow-sm">
        <h3 className="font-display text-lg font-semibold text-navy mb-6">Your details</h3>
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-1.5">
              Full name *
            </label>
            <input
              id="name"
              {...register('name', { required: 'Name is required' })}
              className="w-full px-4 py-2.5 rounded-lg border border-sand bg-cream/30 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
              placeholder="Jane Smith"
            />
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-1.5">
              Email *
            </label>
            <input
              id="email"
              type="email"
              {...register('email', { required: 'Email is required' })}
              className="w-full px-4 py-2.5 rounded-lg border border-sand bg-cream/30 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
              placeholder="jane@example.com"
            />
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
          </div>
        </div>
        <div className="mt-6">
          <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-1.5">
            Phone
          </label>
          <input
            id="phone"
            type="tel"
            {...register('phone')}
            className="w-full px-4 py-2.5 rounded-lg border border-sand bg-cream/30 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
            placeholder="+1 (555) 000-0000"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-sand p-6 md:p-8 shadow-sm">
        <h3 className="font-display text-lg font-semibold text-navy mb-6">Event info</h3>
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="eventType" className="block text-sm font-medium text-charcoal mb-1.5">
              Event type *
            </label>
            <select
              id="eventType"
              {...register('eventType', { required: 'Please select' })}
              className="w-full px-4 py-2.5 rounded-lg border border-sand bg-cream/30 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
            >
              <option value="">Select...</option>
              <option value="wedding">Wedding</option>
              <option value="corporate">Corporate</option>
              <option value="other">Other</option>
            </select>
            {errors.eventType && <p className="mt-1 text-sm text-red-600">{errors.eventType.message}</p>}
          </div>
          <div>
            <label htmlFor="eventDate" className="block text-sm font-medium text-charcoal mb-1.5">
              Event date (or approx.)
            </label>
            <input
              id="eventDate"
              type="date"
              {...register('eventDate')}
              className="w-full px-4 py-2.5 rounded-lg border border-sand bg-cream/30 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
            />
          </div>
        </div>
        <div className="mt-6">
          <label htmlFor="guestCount" className="block text-sm font-medium text-charcoal mb-1.5">
            Guest count (approx.)
          </label>
          <input
            id="guestCount"
            {...register('guestCount')}
            className="w-full px-4 py-2.5 rounded-lg border border-sand bg-cream/30 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
            placeholder="e.g. 80–120"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-sand p-6 md:p-8 shadow-sm">
        <h3 className="font-display text-lg font-semibold text-navy mb-6">Preferred consultation</h3>
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="preferredDate" className="block text-sm font-medium text-charcoal mb-1.5">
              Preferred date *
            </label>
            <input
              id="preferredDate"
              type="date"
              {...register('preferredDate', { required: 'Pick a date' })}
              className="w-full px-4 py-2.5 rounded-lg border border-sand bg-cream/30 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
            />
            {errors.preferredDate && <p className="mt-1 text-sm text-red-600">{errors.preferredDate.message}</p>}
          </div>
          <div>
            <label htmlFor="preferredTime" className="block text-sm font-medium text-charcoal mb-1.5">
              Preferred time *
            </label>
            <select
              id="preferredTime"
              {...register('preferredTime', { required: 'Pick a time' })}
              className="w-full px-4 py-2.5 rounded-lg border border-sand bg-cream/30 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
            >
              <option value="">Select...</option>
              <option value="9-12">9 AM – 12 PM</option>
              <option value="12-3">12 PM – 3 PM</option>
              <option value="3-6">3 PM – 6 PM</option>
              <option value="6-8">6 PM – 8 PM</option>
            </select>
            {errors.preferredTime && <p className="mt-1 text-sm text-red-600">{errors.preferredTime.message}</p>}
          </div>
        </div>
        <div className="mt-6">
          <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-1.5">
            Anything else we should know?
          </label>
          <textarea
            id="message"
            rows={4}
            {...register('message')}
            className="w-full px-4 py-2.5 rounded-lg border border-sand bg-cream/30 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent resize-none"
            placeholder="Venue booked, budget range, special requests..."
          />
        </div>
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full sm:w-auto"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin mr-2" />
            Sending...
          </>
        ) : (
          'Submit inquiry'
        )}
      </Button>
    </form>
  );
}
