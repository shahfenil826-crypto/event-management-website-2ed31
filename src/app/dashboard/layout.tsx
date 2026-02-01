'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isRoot = pathname === '/dashboard';

  return (
    <div className="min-h-screen bg-cream">
      {!isRoot && (
        <div className="border-b border-sand bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 text-sm text-stone hover:text-gold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Portal
            </Link>
          </div>
        </div>
      )}
      {children}
    </div>
  );
}
