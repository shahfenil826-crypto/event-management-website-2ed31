'use client';

import { useState } from 'react';
import { Send, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const thread = [
  { id: '1', from: 'planner', name: 'Lumière Events', text: 'Hi! We\'ve added the venue contract to your Documents. Please review and e-sign when ready. Let us know if you have any questions.', time: '2 days ago' },
  { id: '2', from: 'client', name: 'You', text: 'Thanks! I\'ll sign it today. Can we also lock in the caterer by end of week?', time: '1 day ago' },
  { id: '3', from: 'planner', name: 'Lumière Events', text: 'Absolutely. I\'ve sent you three options—check your email. We can do a tasting call next week and confirm.', time: '12 hours ago' },
];

export function MessageInbox() {
  const [message, setMessage] = useState('');

  return (
    <div className="bg-white rounded-2xl border border-sand overflow-hidden">
      <div className="p-4 border-b border-sand flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-sand/60 flex items-center justify-center text-gold">
          <MessageSquare className="w-5 h-5" />
        </div>
        <div>
          <p className="font-medium text-charcoal">Lumière Events</p>
          <p className="text-xs text-stone">Your event planner</p>
        </div>
      </div>
      <div className="p-6 space-y-4 max-h-96 overflow-y-auto">
        {thread.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.from === 'client' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                m.from === 'client'
                  ? 'bg-navy text-cream'
                  : 'bg-sand/50 text-charcoal'
              }`}
            >
              <p className="text-xs font-medium opacity-80 mb-1">{m.name} · {m.time}</p>
              <p className="text-sm">{m.text}</p>
            </div>
          </div>
        ))}
      </div>
      <form
        className="p-4 border-t border-sand flex gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          if (message.trim()) setMessage('');
        }}
      >
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 px-4 py-2.5 rounded-lg border border-sand bg-cream/30 focus:outline-none focus:ring-2 focus:ring-gold"
        />
        <Button type="submit" variant="primary" size="md">
          <Send className="w-4 h-4" />
        </Button>
      </form>
    </div>
  );
}
