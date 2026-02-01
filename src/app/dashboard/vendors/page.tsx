import { Metadata } from 'next';
import { VendorList } from '@/components/dashboard/VendorList';

export const metadata: Metadata = {
  title: 'Vendors',
};

export default function VendorsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display text-2xl md:text-3xl font-semibold text-navy mb-2">
        Vendors
      </h1>
      <p className="text-stone mb-8">
        Your vendor list, assignments, and documents. Communicate and track progress in one place.
      </p>
      <VendorList />
    </div>
  );
}
