'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle, ArrowRight, ShieldCheck, Phone, FileText, Building2, MapPin } from 'lucide-react';
import { COMPANY_CONFIG } from '@/lib/config';

function SuccessContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id') || 'BR-2026-00106';
  const name = searchParams.get('name') || 'Valued Entrepreneur';
  const amount = searchParams.get('amount') || '25';
  const product = searchParams.get('product') || 'Business Loan';

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl text-center space-y-6">
      <div className="w-16 h-16 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center mx-auto mb-2">
        <CheckCircle className="w-10 h-10" />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-bold text-accent-700 uppercase tracking-wider bg-accent-50 px-3 py-1 rounded-full">
          Application Received Successfully
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-900 tracking-tight">
          Thank You, {name}!
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Your enquiry for ₹{amount} Lakhs has been recorded and assigned to our Gaya credit assistance team.
        </p>
      </div>

      {/* Reference Card */}
      <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 text-left space-y-2">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
          <span className="text-xs text-slate-500">Unique Enquiry Reference ID:</span>
          <span className="text-base font-extrabold text-brand-900 font-mono">{id}</span>
        </div>
        <div className="flex items-center justify-between text-xs pt-1">
          <span className="text-slate-500">Selected Product:</span>
          <span className="font-semibold text-slate-800 capitalize">{product.replace(/_/g, ' ')}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-500">Service Coverage:</span>
          <span className="font-semibold text-slate-800">Bihar Statewide (HQ: Gaya)</span>
        </div>
      </div>

      {/* What Happens Next */}
      <div className="text-left space-y-3 pt-2">
        <h3 className="text-sm font-bold text-brand-900">What Happens Next?</h3>
        <ol className="list-decimal pl-5 space-y-2 text-xs text-slate-600 leading-relaxed">
          <li><strong>Qualification Call:</strong> A dedicated loan manager will call from our official phone line to verify turnover and banking details.</li>
          <li><strong>Document Checklist:</strong> We will share a customized checklist for your GST, ITR, and 12-month bank statements.</li>
          <li><strong>Lender Review:</strong> With your permission, your dossier will be routed to the most competitive associated Bank or NBFC.</li>
        </ol>
      </div>

      {/* Direct Contact Card */}
      <div className="p-4 bg-brand-950 text-white rounded-2xl text-xs space-y-2 text-left">
        <div className="flex items-center gap-2 text-accent-400 font-semibold">
          <Building2 className="w-4 h-4" />
          <span>Need immediate assistance on this application?</span>
        </div>
        <p className="text-slate-300">
          Call our Gaya headquarters directly at <strong className="text-white">{COMPANY_CONFIG.contact.phone}</strong> or WhatsApp us at <strong className="text-white">{COMPANY_CONFIG.contact.mobileWhatsApp}</strong> quoting your Enquiry ID: <strong>{id}</strong>.
        </p>
      </div>

      <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          href="/"
          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors"
        >
          Return to Homepage
        </Link>
        <Link
          href="/emi-calculator"
          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-brand-900 hover:bg-brand-800 text-white font-bold text-xs transition-colors"
        >
          Check EMI Breakdown
        </Link>
      </div>
    </div>
  );
}

export default function ApplySuccessPage() {
  return (
    <div className="py-16 sm:py-24 bg-slate-50 min-h-screen flex items-center justify-center px-4">
      <Suspense fallback={<div className="text-center text-slate-400">Loading Confirmation...</div>}>
        <SuccessContent />
      </Suspense>
    </div>
  );
}
