'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { CheckCircle, Loader2, CreditCard } from 'lucide-react';

const HAS_STRIPE = typeof process !== 'undefined' && process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;

export default function CheckoutPage() {
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [card, setCard] = useState('4242 4242 4242 4242');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSuccess(true);
    setLoading(false);
  };

  if (success) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-md mx-auto bg-white rounded-2xl border border-sand p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-sage/20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-sage" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-navy">Payment successful</h2>
          <p className="mt-3 text-stone">
            Your deposit of $3,000 has been processed. A receipt has been sent to your email.
          </p>
          <Button href="/dashboard/payments" className="mt-8">
            Back to Payments
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display text-2xl font-semibold text-navy mb-8">Checkout</h1>
      <div className="max-w-md">
        <div className="bg-white rounded-2xl border border-sand p-6 md:p-8">
          <h2 className="font-display text-xl font-semibold text-navy mb-1">Pay invoice #1024</h2>
          <p className="text-stone text-sm mb-6">50% deposit · $3,000.00</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="card" className="block text-sm font-medium text-charcoal mb-2">
                Card number
              </label>
              <div className="relative">
                <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone" />
                <input
                  id="card"
                  type="text"
                  value={card}
                  onChange={(e) => setCard(e.target.value)}
                  placeholder="4242 4242 4242 4242"
                  className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-sand bg-cream/30 focus:outline-none focus:ring-2 focus:ring-gold"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="exp" className="block text-sm font-medium text-charcoal mb-2">
                  Expiry
                </label>
                <input
                  id="exp"
                  type="text"
                  placeholder="MM/YY"
                  className="w-full px-4 py-2.5 rounded-lg border border-sand bg-cream/30 focus:outline-none focus:ring-2 focus:ring-gold"
                />
              </div>
              <div>
                <label htmlFor="cvc" className="block text-sm font-medium text-charcoal mb-2">
                  CVC
                </label>
                <input
                  id="cvc"
                  type="text"
                  placeholder="123"
                  className="w-full px-4 py-2.5 rounded-lg border border-sand bg-cream/30 focus:outline-none focus:ring-2 focus:ring-gold"
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  Processing...
                </>
              ) : (
                'Pay $3,000.00'
              )}
            </Button>
          </form>

          <p className="mt-6 text-xs text-stone text-center">
            Demo checkout. For production, integrate Stripe (or another processor) with a secure backend.
          </p>
        </div>
      </div>
    </div>
  );
}
