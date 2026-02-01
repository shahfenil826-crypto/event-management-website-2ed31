'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/Button';
import { CheckCircle, Loader2 } from 'lucide-react';

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl border border-sand p-8 md:p-12 text-center animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-sage/20 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-sage" />
        </div>
        <h2 className="font-display text-2xl font-semibold text-navy">Message sent</h2>
        <p className="mt-3 text-stone max-w-md mx-auto">
          Thanks for reaching out. We&apos;ve received your message and will get back to you within 24 hours.
          You&apos;ll also receive an automated confirmation email shortly.
        </p>
        <Button href="/" className="mt-8" variant="outline">
          Back to Home
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl border border-sand p-6 md:p-8 shadow-sm">
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-1.5">
            Name *
          </label>
          <input
            id="name"
            {...register('name', { required: 'Name is required' })}
            className="w-full px-4 py-2.5 rounded-lg border border-sand bg-cream/30 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
            placeholder="Your name"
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
            placeholder="you@example.com"
          />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
        </div>
      </div>
      <div className="mt-6">
        <label htmlFor="subject" className="block text-sm font-medium text-charcoal mb-1.5">
          Subject *
        </label>
        <input
          id="subject"
          {...register('subject', { required: 'Subject is required' })}
          className="w-full px-4 py-2.5 rounded-lg border border-sand bg-cream/30 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
          placeholder="e.g. Wedding inquiry, Corporate event"
        />
        {errors.subject && <p className="mt-1 text-sm text-red-600">{errors.subject.message}</p>}
      </div>
      <div className="mt-6">
        <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-1.5">
          Message *
        </label>
        <textarea
          id="message"
          rows={5}
          {...register('message', { required: 'Message is required' })}
          className="w-full px-4 py-2.5 rounded-lg border border-sand bg-cream/30 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent resize-none"
          placeholder="Tell us about your event..."
        />
        {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>}
      </div>
      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="mt-6"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin mr-2" />
            Sending...
          </>
        ) : (
          'Send message'
        )}
      </Button>
    </form>
  );
}
