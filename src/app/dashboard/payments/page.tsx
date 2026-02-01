import { Metadata } from 'next';
import Link from 'next/link';
import { PaymentMethods } from '@/components/dashboard/PaymentMethods';
import { CreditCard, FileText } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Payments',
};

const invoices = [
  { id: '1024', amount: 3000, due: '2025-02-01', status: 'Pending', description: '50% deposit' },
  { id: '1025', amount: 3000, due: '2025-06-01', status: 'Upcoming', description: 'Final payment' },
];

export default function PaymentsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display text-2xl md:text-3xl font-semibold text-navy mb-2">
        Payments
      </h1>
      <p className="text-stone mb-8">
        Pay deposits and invoices securely online.
      </p>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="font-display text-lg font-semibold text-navy">Invoices</h2>
          {invoices.map((inv) => (
            <div
              key={inv.id}
              className="flex flex-col sm:flex-row sm:items-center gap-4 p-6 bg-white rounded-2xl border border-sand"
            >
              <div className="flex items-center gap-4 flex-1">
                <div className="w-12 h-12 rounded-xl bg-sand/60 flex items-center justify-center text-gold">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-medium text-charcoal">Invoice #{inv.id}</p>
                  <p className="text-sm text-stone">{inv.description} · Due {inv.due}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-lg font-semibold text-navy">
                  ${inv.amount.toLocaleString()}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    inv.status === 'Pending' ? 'bg-gold/20 text-charcoal' : 'bg-sand/60 text-stone'
                  }`}
                >
                  {inv.status}
                </span>
                {inv.status === 'Pending' && (
                  <Link
                    href="/dashboard/payments/checkout"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-navy text-cream text-sm font-medium hover:bg-charcoal"
                  >
                    <CreditCard className="w-4 h-4" /> Pay now
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
        <div>
          <PaymentMethods />
        </div>
      </div>
    </div>
  );
}
