'use client';

import { Mail, FileText } from 'lucide-react';

const vendors = [
  { id: '1', name: 'Garden Estate', role: 'Venue', status: 'Confirmed', email: 'events@gardenestate.com' },
  { id: '2', name: 'Blossom Catering', role: 'Catering', status: 'In progress', email: 'hello@blossomcatering.com' },
  { id: '3', name: 'Lens & Light', role: 'Photography', status: 'Proposal sent', email: 'book@lenslight.com' },
  { id: '4', name: 'Floral Studio', role: 'Florals', status: 'Pending', email: 'info@floralstudio.com' },
];

export function VendorList() {
  return (
    <div className="space-y-4">
      {vendors.map((v) => (
        <div
          key={v.id}
          className="flex flex-col sm:flex-row sm:items-center gap-4 p-6 bg-white rounded-2xl border border-sand"
        >
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h3 className="font-display font-semibold text-navy">{v.name}</h3>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  v.status === 'Confirmed'
                    ? 'bg-sage/20 text-sage'
                    : v.status === 'In progress'
                    ? 'bg-gold/20 text-charcoal'
                    : 'bg-sand/60 text-stone'
                }`}
              >
                {v.status}
              </span>
            </div>
            <p className="text-sm text-stone mt-1">{v.role}</p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${v.email}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-sand text-sm font-medium hover:bg-sand/30"
            >
              <Mail className="w-4 h-4" /> Email
            </a>
            <button
              type="button"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-sand text-sm font-medium hover:bg-sand/30"
            >
              <FileText className="w-4 h-4" /> Docs
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
