'use client';

import { format } from 'date-fns';
import { Check, Circle, Calendar } from 'lucide-react';

const milestones = [
  { id: '1', date: '2025-01-15', title: 'Contract signed', done: true },
  { id: '2', date: '2025-02-01', title: 'Deposit due (50%)', done: false },
  { id: '3', date: '2025-03-15', title: 'Venue & catering confirmed', done: false },
  { id: '4', date: '2025-04-01', title: 'Invitations sent', done: false },
  { id: '5', date: '2025-05-15', title: 'Final headcount', done: false },
  { id: '6', date: '2025-06-01', title: 'Final payment due', done: false },
  { id: '7', date: '2025-06-22', title: 'Wedding day', done: false },
];

export function TimelineView() {
  return (
    <div className="bg-white rounded-2xl border border-sand overflow-hidden">
      <div className="p-6 border-b border-sand flex items-center justify-between flex-wrap gap-4">
        <h2 className="font-display text-lg font-semibold text-navy">Garden Estate Wedding</h2>
        <a
          href="/schedule"
          className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:underline"
        >
          <Calendar className="w-4 h-4" /> View calendar
        </a>
      </div>
      <ul className="divide-y divide-sand">
        {milestones.map((m) => (
          <li key={m.id} className="flex items-center gap-4 px-6 py-4">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                m.done ? 'bg-sage/20 text-sage' : 'bg-sand/50 text-stone'
              }`}
            >
              {m.done ? <Check className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-charcoal">{m.title}</p>
              <p className="text-sm text-stone">{format(new Date(m.date), 'MMMM d, yyyy')}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
