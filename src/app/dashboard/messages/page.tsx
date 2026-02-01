import { Metadata } from 'next';
import { MessageInbox } from '@/components/dashboard/MessageInbox';

export const metadata: Metadata = {
  title: 'Messages',
};

export default function MessagesPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display text-2xl md:text-3xl font-semibold text-navy mb-2">
        Messages
      </h1>
      <p className="text-stone mb-8">
        Chat with your event planner. We typically respond within 24 hours.
      </p>
      <MessageInbox />
    </div>
  );
}
