import React from 'react';
import { Metadata } from 'next';
import { COMPANY_CONFIG } from '@/lib/config';
import { Mail, Phone, MapPin, Clock, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: `Grievance Redressal Policy | ${COMPANY_CONFIG.name}`,
  description: `Grievance redressal mechanism and nodal officer contact details for ${COMPANY_CONFIG.name}, Gaya, Bihar.`,
};

export default function GrievanceRedressalPage() {
  return (
    <div className="py-16 sm:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-slate-700 text-sm leading-relaxed">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-accent-600 bg-accent-50 px-3 py-1 rounded-full">
            Customer Protection
          </span>
          <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold text-brand-900 tracking-tight">
            Grievance Redressal Mechanism
          </h1>
          <p className="mt-2 text-xs text-slate-400">
            Dedicated resolution framework for applicants and enterprises in Bihar.
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-brand-900">1. Our Commitment to Fair Customer Treatment</h2>
          <p>
            At {COMPANY_CONFIG.name}, we are committed to transparent, fair, and prompt communication with all business loan applicants. If you experience any dissatisfaction regarding staff behavior, misleading information, or delayed file coordination, we encourage you to lodge a formal grievance.
          </p>
        </section>

        {/* Nodal Officer Box */}
        <div className="p-8 bg-slate-50 border border-slate-200 rounded-3xl space-y-4">
          <div className="flex items-center gap-2 text-brand-900 font-bold text-base">
            <ShieldCheck className="w-5 h-5 text-accent-600 shrink-0" />
            <span>Designated Grievance & Compliance Officer</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-slate-400 block mb-0.5">Officer Name:</span>
              <p className="font-bold text-brand-900 text-sm">{COMPANY_CONFIG.grievanceOfficer.name}</p>
            </div>
            <div>
              <span className="text-slate-400 block mb-0.5">Designation:</span>
              <p className="font-semibold text-slate-700">{COMPANY_CONFIG.grievanceOfficer.designation}</p>
            </div>
            <div>
              <span className="text-slate-400 block mb-0.5">Direct Email:</span>
              <a href={`mailto:${COMPANY_CONFIG.grievanceOfficer.email}`} className="text-accent-600 font-bold hover:underline">
                {COMPANY_CONFIG.grievanceOfficer.email}
              </a>
            </div>
            <div>
              <span className="text-slate-400 block mb-0.5">Helpline Phone:</span>
              <p className="font-semibold text-slate-700">{COMPANY_CONFIG.grievanceOfficer.phone}</p>
            </div>
            <div className="sm:col-span-2">
              <span className="text-slate-400 block mb-0.5">Postal Address:</span>
              <p className="text-slate-700">{COMPANY_CONFIG.grievanceOfficer.address}</p>
            </div>
          </div>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-brand-900">2. Escalation Matrix & Turnaround Timelines</h2>
          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-xl border border-slate-200">
              <span className="font-bold text-brand-900">Level 1 - Telecaller / Loan Executive Level:</span>
              <p className="text-slate-600 mt-1">Contact your assigned loan manager directly for routine status updates. Typical turnaround: 24 working hours.</p>
            </div>
            <div className="p-4 rounded-xl border border-slate-200">
              <span className="font-bold text-brand-900">Level 2 - Branch Sales Manager (Gaya / Patna):</span>
              <p className="text-slate-600 mt-1">If unresolved within 24 hours, email {COMPANY_CONFIG.contact.email} with your Enquiry Reference ID. Typical turnaround: 48 working hours.</p>
            </div>
            <div className="p-4 rounded-xl border border-slate-200">
              <span className="font-bold text-brand-900">Level 3 - Principal Grievance Officer:</span>
              <p className="text-slate-600 mt-1">If still unsatisfied, address directly to {COMPANY_CONFIG.grievanceOfficer.email}. Acknowledged within 24 hours and resolved within 5 working days.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
