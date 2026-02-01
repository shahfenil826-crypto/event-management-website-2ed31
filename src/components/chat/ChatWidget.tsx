'use client';

import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import Link from 'next/link';

const quickReplies = [
  'Book a consultation',
  'View pricing',
  'Ask about availability',
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [replied, setReplied] = useState(false);

  const sendMessage = () => {
    if (!message.trim()) return;
    setReplied(true);
    setMessage('');
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-40">
        {open ? (
          <div className="bg-white rounded-2xl shadow-xl border border-sand w-[340px] max-w-[calc(100vw-3rem)] overflow-hidden animate-slide-up">
            <div className="flex items-center justify-between px-4 py-3 bg-navy text-cream">
              <span className="font-display font-semibold">Chat with us</span>
              <button
                type="button"
                aria-label="Close chat"
                className="p-1.5 rounded-lg hover:bg-white/10"
                onClick={() => setOpen(false)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 space-y-3 max-h-[320px] overflow-y-auto">
              <div className="bg-sand/50 rounded-xl px-3 py-2 text-sm text-charcoal">
                Hi! How can we help? You can book a consultation, ask about pricing, or reach out anytime.
              </div>
              {!replied ? (
                <div className="space-y-2">
                  <p className="text-xs font-medium text-stone">Quick options:</p>
                  {quickReplies.map((reply) => (
                    <Link
                      key={reply}
                      href={reply.includes('consultation') ? '/book' : reply.includes('pricing') ? '/#pricing' : '/contact'}
                      className="block text-sm text-navy hover:text-gold transition-colors"
                      onClick={() => setOpen(false)}
                    >
                      → {reply}
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="bg-sand/50 rounded-xl px-3 py-2 text-sm text-charcoal">
                  Thanks! We&apos;ll reply within 24 hours. For faster help, call us or <Link href="/contact" className="text-gold underline">send an email</Link>.
                </div>
              )}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type your message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  className="flex-1 px-3 py-2 rounded-lg border border-sand text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                />
                <button
                  type="button"
                  onClick={sendMessage}
                  className="p-2 bg-navy text-cream rounded-lg hover:bg-charcoal transition-colors"
                  aria-label="Send"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <button
            type="button"
            aria-label="Open chat"
            className="flex items-center justify-center w-14 h-14 bg-navy text-cream rounded-full shadow-lg hover:bg-charcoal transition-colors"
            onClick={() => setOpen(true)}
          >
            <MessageCircle className="w-6 h-6" />
          </button>
        )}
      </div>
    </>
  );
}
