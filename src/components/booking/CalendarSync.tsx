'use client';

import { Calendar, Chrome, Mail } from 'lucide-react';
import Link from 'next/link';

export function CalendarSync() {
  return (
    <div className="rounded-2xl border border-sand bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="w-5 h-5 text-gold" />
        <h3 className="font-display text-lg font-semibold text-navy">Add to calendar</h3>
      </div>
      <p className="text-sm text-stone mb-4">
        After booking, add your consultation to Google Calendar or Outlook.
      </p>
      <div className="space-y-2">
        <a
          href="#"
          className="flex items-center gap-3 w-full px-4 py-3 rounded-lg border border-sand hover:bg-sand/30 transition-colors text-sm font-medium text-charcoal"
        >
          <Chrome className="w-5 h-5 text-[#4285F4]" />
          Google Calendar
        </a>
        <a
          href="#"
          className="flex items-center gap-3 w-full px-4 py-3 rounded-lg border border-sand hover:bg-sand/30 transition-colors text-sm font-medium text-charcoal"
        >
          <Mail className="w-5 h-5 text-[#0078D4]" />
          Outlook / Microsoft 365
        </a>
      </div>
      <p className="mt-4 text-xs text-stone">
        We&apos;ll also send an .ics attachment in your confirmation email.
      </p>
    </div>
  );
}
