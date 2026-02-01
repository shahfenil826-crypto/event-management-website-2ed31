import { Metadata } from 'next';
import Link from 'next/link';
import {
  Calendar,
  FileText,
  MessageSquare,
  Bell,
  CreditCard,
  Users,
  ChevronRight,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Client Portal',
  description: 'Access your event timeline, documents, messages, and payments in one place.',
};

const quickLinks = [
  { href: '/dashboard/timeline', icon: Calendar, label: 'Event timeline', desc: 'Key dates & milestones' },
  { href: '/dashboard/documents', icon: FileText, label: 'Documents', desc: 'Contracts, invoices' },
  { href: '/dashboard/messages', icon: MessageSquare, label: 'Messages', desc: 'Chat with your planner' },
  { href: '/dashboard/payments', icon: CreditCard, label: 'Payments', desc: 'Invoices & payments' },
  { href: '/dashboard/vendors', icon: Users, label: 'Vendors', desc: 'Vendor list & assignments' },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <div>
            <h1 className="font-display text-3xl md:text-4xl font-semibold text-navy">
              Client Portal
            </h1>
            <p className="mt-2 text-stone">
              Welcome back. Manage your event in one place.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-stone">Garden Estate Wedding</span>
            <span className="px-3 py-1 rounded-full bg-sage/20 text-sage text-sm font-medium">
              Active
            </span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickLinks.map(({ href, icon: Icon, label, desc }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-start gap-4 p-6 bg-white rounded-2xl border border-sand hover:shadow-lg hover:border-stone/50 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-sand/60 flex items-center justify-center text-gold group-hover:bg-gold/20 transition-colors">
                <Icon className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="font-display font-semibold text-navy group-hover:text-gold transition-colors">
                  {label}
                </h2>
                <p className="text-sm text-stone mt-0.5">{desc}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-stone group-hover:text-gold shrink-0" />
            </Link>
          ))}
        </div>

        <div className="mt-12 bg-white rounded-2xl border border-sand p-6 md:p-8">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-gold" />
            <h2 className="font-display text-lg font-semibold text-navy">Recent updates</h2>
          </div>
          <ul className="space-y-4">
            <li className="flex gap-4 pb-4 border-b border-sand">
              <span className="text-xs text-stone shrink-0">2 days ago</span>
              <div>
                <p className="font-medium text-charcoal">Venue contract sent</p>
                <p className="text-sm text-stone">Please review and sign in Documents.</p>
              </div>
            </li>
            <li className="flex gap-4 pb-4 border-b border-sand">
              <span className="text-xs text-stone shrink-0">5 days ago</span>
              <div>
                <p className="font-medium text-charcoal">Deposit invoice #1024</p>
                <p className="text-sm text-stone">50% deposit due by Feb 1. Pay in Payments.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="text-xs text-stone shrink-0">1 week ago</span>
              <div>
                <p className="font-medium text-charcoal">Timeline updated</p>
                <p className="text-sm text-stone">New milestones added. Check Timeline.</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
