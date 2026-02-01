'use client';

import { CreditCard, Shield } from 'lucide-react';

export function PaymentMethods() {
  return (
    <div className="bg-white rounded-2xl border border-sand p-6">
      <h2 className="font-display text-lg font-semibold text-navy mb-4">Payment methods</h2>
      <p className="text-sm text-stone mb-4">
        Add a card for faster checkout. Stored securely.
      </p>
      <div className="space-y-3">
        <div className="flex items-center gap-3 p-3 rounded-lg border border-sand">
          <CreditCard className="w-5 h-5 text-stone" />
          <div>
            <p className="font-medium text-charcoal text-sm">•••• 4242</p>
            <p className="text-xs text-stone">Expires 12/26</p>
          </div>
          <span className="ml-auto text-xs text-sage font-medium">Default</span>
        </div>
        <button
          type="button"
          className="w-full py-2.5 rounded-lg border border-dashed border-sand text-sm font-medium text-stone hover:bg-sand/20 hover:border-stone transition-colors"
        >
          + Add payment method
        </button>
      </div>
      <div className="mt-6 flex items-center gap-2 text-xs text-stone">
        <Shield className="w-4 h-4 text-sage" />
        <span>Payments are processed securely. We never store your full card number.</span>
      </div>
    </div>
  );
}
