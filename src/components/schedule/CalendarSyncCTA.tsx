'use client';

import { Chrome, Mail } from 'lucide-react';

export function CalendarSyncCTA() {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href="#"
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-sand bg-white hover:bg-sand/30 text-sm font-medium text-charcoal transition-colors"
      >
        <Chrome className="w-4 h-4 text-[#4285F4]" />
        Google Calendar
      </a>
      <a
        href="#"
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-sand bg-white hover:bg-sand/30 text-sm font-medium text-charcoal transition-colors"
      >
        <Mail className="w-4 h-4 text-[#0078D4]" />
        Outlook
      </a>
    </div>
  );
}
