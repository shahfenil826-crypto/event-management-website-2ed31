import { Metadata } from 'next';
import Link from 'next/link';
import { FileText, PenTool, Download } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Documents',
};

const docs = [
  { id: '1', name: 'Planning contract', type: 'Contract', status: 'Signed', date: 'Jan 15, 2025' },
  { id: '2', name: 'Venue agreement', type: 'Contract', status: 'Awaiting signature', date: 'Jan 20, 2025' },
  { id: '3', name: 'Invoice #1024 (Deposit)', type: 'Invoice', status: 'Pending', date: 'Jan 18, 2025' },
];

export default function DocumentsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display text-2xl md:text-3xl font-semibold text-navy mb-2">
        Documents
      </h1>
      <p className="text-stone mb-8">
        Contracts, invoices, and event documents. Sign securely online.
      </p>

      <div className="space-y-4">
        {docs.map((d) => (
          <div
            key={d.id}
            className="flex flex-col sm:flex-row sm:items-center gap-4 p-6 bg-white rounded-2xl border border-sand"
          >
            <div className="flex items-center gap-4 flex-1">
              <div className="w-12 h-12 rounded-xl bg-sand/60 flex items-center justify-center text-gold">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <p className="font-medium text-charcoal">{d.name}</p>
                <p className="text-sm text-stone">
                  {d.type} · {d.date}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  d.status === 'Signed'
                    ? 'bg-sage/20 text-sage'
                    : d.status === 'Awaiting signature'
                    ? 'bg-gold/20 text-charcoal'
                    : 'bg-sand/60 text-stone'
                }`}
              >
                {d.status}
              </span>
              {d.status === 'Awaiting signature' ? (
                <Link
                  href="/dashboard/documents/sign"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-navy text-cream text-sm font-medium hover:bg-charcoal"
                >
                  <PenTool className="w-4 h-4" /> Sign
                </Link>
              ) : (
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-sand text-sm font-medium hover:bg-sand/30"
                >
                  <Download className="w-4 h-4" /> Download
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
