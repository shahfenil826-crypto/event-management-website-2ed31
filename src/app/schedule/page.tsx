import { Metadata } from 'next';
import { EventCalendar } from '@/components/schedule/EventCalendar';
import { CalendarSyncCTA } from '@/components/schedule/CalendarSyncCTA';

export const metadata: Metadata = {
  title: 'Event Calendar & Scheduling',
  description: 'View consultations, event timelines, and sync with Google Calendar or Outlook.',
};

export default function SchedulePage() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
          <div>
            <h1 className="font-display text-3xl md:text-4xl font-semibold text-navy">
              Event Calendar
            </h1>
            <p className="mt-2 text-stone">
              Consultations, event timelines, and key milestones. Sync with your calendar.
            </p>
          </div>
          <CalendarSyncCTA />
        </div>
        <EventCalendar />
      </div>
    </div>
  );
}
