import { Metadata } from 'next';
import { TimelineView } from '@/components/dashboard/TimelineView';

export const metadata: Metadata = {
  title: 'Event Timeline',
};

export default function TimelinePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display text-2xl md:text-3xl font-semibold text-navy mb-2">
        Event timeline
      </h1>
      <p className="text-stone mb-8">
        Key dates and milestones for Garden Estate Wedding. Sync with your calendar.
      </p>
      <TimelineView />
    </div>
  );
}
