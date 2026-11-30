import React from 'react';
import { Metadata } from 'next';
import { COMPANY_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: `Privacy Policy | ${COMPANY_CONFIG.name}`,
  description: `Privacy policy and customer data protection standards of ${COMPANY_CONFIG.name}, Bihar.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-16 sm:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-slate-700 text-sm leading-relaxed">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-accent-600 bg-accent-50 px-3 py-1 rounded-full">
            Legal & Compliance
          </span>
          <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold text-brand-900 tracking-tight">
            Privacy Policy & Data Protection Policy
          </h1>
          <p className="mt-2 text-xs text-slate-400">Last updated: December 2026</p>
        </div>

        <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs space-y-1">
          <p className="font-semibold text-brand-900">Entity Details:</p>
          <p>{COMPANY_CONFIG.legalName}</p>
          <p>Headquarters: {COMPANY_CONFIG.headquarters.street}, {COMPANY_CONFIG.headquarters.city}, Bihar {COMPANY_CONFIG.headquarters.pincode}</p>
          <p>Official Contact: {COMPANY_CONFIG.contact.email} | {COMPANY_CONFIG.contact.phone}</p>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-brand-900">1. Nature of Our Business</h2>
          <p>
            {COMPANY_CONFIG.name} operates as a Direct Selling Agent (DSA) and loan intermediary facilitating commercial business finance, MSME credit, and loan against property applications between eligible enterprises and our associated institutional Banks and Non-Banking Financial Companies (NBFCs). We are NOT a direct lending entity or banking institution.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-brand-900">2. Information We Collect</h2>
          <p>When you complete a business loan enquiry on our platform or interact with our personnel, we collect:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs">
            <li><strong>Personal Contact Information:</strong> Full Name, Mobile Phone Number, Email Address, Residential Town, and District in Bihar.</li>
            <li><strong>Commercial & Business Details:</strong> Trade Name, Constitution (Proprietorship, Partnership, Pvt Ltd, etc.), Business Vintage, Nature of Industry/Trade, Operational Address, and Pincode.</li>
            <li><strong>Financial Profiles:</strong> Reported Annual & Monthly GST Turnover, Availability of Income Tax Returns (ITR), Banking Statement duration, approximate bureau score range, and property ownership details (for secured facilities).</li>
            <li><strong>Technical Telemetry:</strong> IP Address, timestamp of consent, browser type, referral URLs, and UTM campaign parameters for attribution analysis.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-brand-900">3. Purpose and Legal Basis of Processing</h2>
          <p>We process collected data exclusively to:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs">
            <li>Evaluate preliminary business eligibility for commercial credit products from ₹10 Lakh to ₹1 Crore.</li>
            <li>Communicate with you via telephone, WhatsApp, SMS, or email regarding your specific financing request.</li>
            <li>Share relevant application dossiers with associated RBI-regulated partner Banks and NBFCs solely upon your documented consent.</li>
            <li>Maintain statutory records, audit histories, and comply with applicable Indian laws and regulatory mandates.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-brand-900">4. Sharing with Third Parties & Institutional Lenders</h2>
          <p>
            We do NOT sell, rent, or trade your personal or financial data to unauthorized third-party marketing brokers. Your information is shared strictly with authorized credit underwriters and partner Banks/NBFCs with whom we hold established DSA channel relationships for the sole purpose of evaluating and processing your loan application.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-brand-900">5. Strict Prohibition on Sensitive Credentials</h2>
          <p>
            We adhere strictly to secure financial practices. We will <strong>NEVER</strong> ask you for internet banking passwords, ATM/debit card PINs, credit card CVVs, or OTPs sent by your bank. Any communication requesting such details is fraudulent and must be reported immediately.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-brand-900">6. Data Retention & Deletion Rights</h2>
          <p>
            You have the right to request access to the information we hold about your enterprise or request erasure of your lead profile if your application is closed or withdrawn, subject to statutory record-retention requirements under Indian tax and financial statutes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-brand-900">7. Grievance Redressal Officer</h2>
          <p>In accordance with the Information Technology Act, 2000 and rules made thereunder:</p>
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-1">
            <p><strong>Name:</strong> {COMPANY_CONFIG.grievanceOfficer.name}</p>
            <p><strong>Designation:</strong> {COMPANY_CONFIG.grievanceOfficer.designation}</p>
            <p><strong>Email:</strong> {COMPANY_CONFIG.grievanceOfficer.email}</p>
            <p><strong>Address:</strong> {COMPANY_CONFIG.grievanceOfficer.address}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
