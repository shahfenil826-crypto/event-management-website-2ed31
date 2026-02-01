'use client';

import { useState } from 'react';
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameMonth,
  isSameDay,
  isToday,
} from 'date-fns';

const events = [
  { id: '1', date: new Date(2025, 0, 15), title: 'Consultation: Sarah & Michael', type: 'consultation' },
  { id: '2', date: new Date(2025, 0, 22), title: 'Garden Estate Wedding', type: 'event' },
  { id: '3', date: new Date(2025, 0, 28), title: 'Tech Summit 2025', type: 'event' },
  { id: '4', date: new Date(2025, 1, 5), title: 'Consultation: Jennifer Chen', type: 'consultation' },
];

export function EventCalendar() {
  const [current, setCurrent] = useState(new Date(2025, 0, 1));
  const monthStart = startOfMonth(current);
  const monthEnd = endOfMonth(current);
  const start = startOfWeek(monthStart);
  const end = endOfWeek(monthEnd);

  const days: Date[] = [];
  let day = start;
  while (day <= end) {
    days.push(day);
    day = addDays(day, 1);
  }

  const getEventsForDay = (d: Date) =>
    events.filter((e) => isSameDay(e.date, d));

  return (
    <div className="bg-white rounded-2xl border border-sand overflow-hidden shadow-sm">
      <div className="flex items-center justify-between px-6 py-4 border-b border-sand">
        <button
          type="button"
          onClick={() => setCurrent(subMonths(current, 1))}
          className="p-2 rounded-lg hover:bg-sand/50 text-charcoal"
          aria-label="Previous month"
        >
          ←
        </button>
        <h2 className="font-display text-xl font-semibold text-navy">
          {format(current, 'MMMM yyyy')}
        </h2>
        <button
          type="button"
          onClick={() => setCurrent(addMonths(current, 1))}
          className="p-2 rounded-lg hover:bg-sand/50 text-charcoal"
          aria-label="Next month"
        >
          →
        </button>
      </div>
      <div className="grid grid-cols-7 text-center text-sm font-medium text-stone border-b border-sand">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
          <div key={d} className="py-3">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {days.map((d) => {
          const month = isSameMonth(d, current);
          const today = isToday(d);
          const dayEvents = getEventsForDay(d);
          return (
            <div
              key={d.toISOString()}
              className={`min-h-[100px] p-2 border-b border-r border-sand/50 ${
                !month ? 'bg-sand/20' : 'bg-white'
              }`}
            >
              <span
                className={`inline-flex w-8 h-8 items-center justify-center rounded-full text-sm ${
                  today ? 'bg-gold text-white font-semibold' : month ? 'text-charcoal' : 'text-stone'
                }`}
              >
                {format(d, 'd')}
              </span>
              <div className="mt-1 space-y-1">
                {dayEvents.slice(0, 2).map((e) => (
                  <div
                    key={e.id}
                    className={`text-xs px-2 py-1 rounded truncate ${
                      e.type === 'consultation'
                        ? 'bg-sage/20 text-sage'
                        : 'bg-gold/20 text-charcoal'
                    }`}
                    title={e.title}
                  >
                    {e.title}
                  </div>
                ))}
                {dayEvents.length > 2 && (
                  <div className="text-xs text-stone">+{dayEvents.length - 2} more</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="px-6 py-4 bg-sand/20 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-gold/50" /> Event
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-sage/50" /> Consultation
        </span>
      </div>
    </div>
  );
}
