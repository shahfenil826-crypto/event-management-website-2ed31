'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { PenTool, CheckCircle } from 'lucide-react';

export default function SignDocumentPage() {
  const router = useRouter();
  const [signed, setSigned] = useState(false);
  const [agree, setAgree] = useState(false);
  const [name, setName] = useState('');

  const handleSign = () => {
    if (!agree || !name.trim()) return;
    setSigned(true);
  };

  if (signed) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl border border-sand p-8 md:p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-sage/20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-sage" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-navy">Document signed</h2>
          <p className="mt-3 text-stone">
            Your e-signature has been recorded. We&apos;ve sent a copy to your email. You can also
            download it from Documents.
          </p>
          <Button href="/dashboard/documents" className="mt-8">
            Back to Documents
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display text-2xl md:text-3xl font-semibold text-navy mb-2">
        E-Sign: Venue agreement
      </h1>
      <p className="text-stone mb-8">
        Review the terms below and sign electronically. Your signature is legally binding.
      </p>

      <div className="bg-white rounded-2xl border border-sand overflow-hidden">
        <div className="p-6 border-b border-sand bg-sand/20">
          <h2 className="font-display text-lg font-semibold text-navy">Venue agreement</h2>
          <p className="text-sm text-stone mt-1">Garden Estate · Wedding date: June 22, 2025</p>
        </div>
        <div className="p-6 max-h-64 overflow-y-auto text-sm text-charcoal space-y-4">
          <p>
            This Venue Agreement (&quot;Agreement&quot;) is entered into between Garden Estate
            (&quot;Venue&quot;) and the Client for the event on June 22, 2025.
          </p>
          <p>
            The Venue agrees to provide the specified spaces, services, and access as outlined in
            the attached proposal. The Client agrees to comply with Venue policies, pay all fees
            per the payment schedule, and secure necessary permits and insurance.
          </p>
          <p>
            Cancellation terms: 90+ days prior—full refund minus deposit; 60–89 days—50% refund;
            30–59 days—25% refund; under 30 days—no refund.
          </p>
        </div>
        <div className="p-6 border-t border-sand space-y-6">
          <div>
            <label htmlFor="signature-name" className="block text-sm font-medium text-charcoal mb-2">
              Full legal name (as signature) *
            </label>
            <input
              id="signature-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-sand bg-cream/30 focus:outline-none focus:ring-2 focus:ring-gold"
              placeholder="Jane Smith"
            />
          </div>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              className="mt-1 rounded border-sand text-gold focus:ring-gold"
            />
            <span className="text-sm text-charcoal">
              I have read and agree to the terms of this Agreement. I understand that my
              electronic signature is legally binding.
            </span>
          </label>
          <div className="flex gap-4">
            <Button variant="primary" onClick={handleSign} disabled={!agree || !name.trim()}>
              <PenTool className="w-4 h-4 mr-2" /> Sign document
            </Button>
            <Button variant="ghost" onClick={() => router.back()}>
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
