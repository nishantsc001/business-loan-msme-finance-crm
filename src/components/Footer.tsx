import React from 'react';
import Link from 'next/link';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  Lock, 
  ExternalLink,
  AlertTriangle 
} from 'lucide-react';
import { COMPANY_CONFIG } from '@/lib/config';

export function Footer() {
  return (
    <footer className="bg-brand-950 text-slate-300 pt-16 pb-8 border-t border-brand-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-brand-800">
          {/* Col 1 & 2: Brand & DSA Statutory Disclosure */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent-600 flex items-center justify-center text-white font-bold shadow-md">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xl font-bold text-white tracking-tight">{COMPANY_CONFIG.name}</span>
                <p className="text-xs text-accent-400 font-medium">Business Finance Intermediary (DSA)</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              We are an established Direct Selling Agent (DSA) facilitating commercial business loans, MSME finance, and loan against property for entrepreneurs, rice & flour mills, manufacturers, wholesalers, and retailers across all 38 districts of Bihar.
            </p>

            <div className="p-3.5 bg-brand-900/60 rounded-xl border border-brand-800/80 text-xs text-slate-300 space-y-1.5">
              <div className="flex items-center gap-2 text-accent-400 font-semibold">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Statutory Intermediary Notice</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-400">
                {COMPANY_CONFIG.name} is an independent loan facilitator and does NOT claim to be a bank, NBFC, or direct lender. We do not charge upfront fees. All loan sanctions, interest rates, and disbursements are governed entirely by respective RBI-registered lending partners.
              </p>
            </div>

            <div className="pt-2 text-xs text-slate-400 flex items-center gap-4">
              <span>CIN/Trade Reg. Available on Request</span>
              <span>•</span>
              <Link href="/admin/login" className="text-slate-400 hover:text-white flex items-center gap-1 transition-colors">
                <Lock className="w-3 h-3" /> Staff Portal
              </Link>
            </div>
          </div>

          {/* Col 3: Loan Products */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Loan Products</h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/business-loan" className="hover:text-accent-400 transition-colors">
                  Business Loans Overview
                </Link>
              </li>
              <li>
                <Link href="/unsecured-business-loan" className="hover:text-accent-400 transition-colors">
                  Unsecured Business Loan
                </Link>
              </li>
              <li>
                <Link href="/secured-business-loan" className="hover:text-accent-400 transition-colors">
                  Secured Business Loan
                </Link>
              </li>
              <li>
                <Link href="/msme-loan" className="hover:text-accent-400 transition-colors">
                  MSME Business Finance
                </Link>
              </li>
              <li>
                <Link href="/loan-against-property" className="hover:text-accent-400 transition-colors">
                  Loan Against Property (LAP)
                </Link>
              </li>
              <li>
                <Link href="/emi-calculator" className="hover:text-accent-400 transition-colors">
                  Business Loan EMI Calculator
                </Link>
              </li>
              <li>
                <Link href="/apply" className="text-accent-400 font-semibold hover:underline">
                  Online Loan Application →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Bihar Operational Hubs */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Coverage in Bihar</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              We provide active on-ground and doorstep documentation assistance across all 38 districts of Bihar, including:
            </p>
            <div className="flex flex-wrap gap-1.5 text-[11px] text-slate-300">
              <span className="bg-brand-900 px-2 py-1 rounded">Gaya</span>
              <span className="bg-brand-900 px-2 py-1 rounded">Patna</span>
              <span className="bg-brand-900 px-2 py-1 rounded">Muzaffarpur</span>
              <span className="bg-brand-900 px-2 py-1 rounded">Bhagalpur</span>
              <span className="bg-brand-900 px-2 py-1 rounded">Purnia</span>
              <span className="bg-brand-900 px-2 py-1 rounded">Darbhanga</span>
              <span className="bg-brand-900 px-2 py-1 rounded">Begusarai</span>
              <span className="bg-brand-900 px-2 py-1 rounded">Rohtas</span>
              <span className="bg-brand-900 px-2 py-1 rounded">Nalanda</span>
              <span className="bg-brand-900 px-2 py-1 rounded">Aurangabad</span>
              <span className="bg-brand-900 px-2 py-1 rounded">Bhojpur</span>
              <span className="bg-brand-900 px-2 py-1 rounded">+ 27 More Districts</span>
            </div>
          </div>

          {/* Col 5: Head Office & Grievance */}
          <div className="space-y-3 text-xs">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Gaya Headquarters</h3>
            <div className="space-y-2 text-slate-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                <span>
                  {COMPANY_CONFIG.headquarters.street},<br />
                  {COMPANY_CONFIG.headquarters.city}, Bihar {COMPANY_CONFIG.headquarters.pincode}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-accent-500 shrink-0" />
                <a href={`tel:${COMPANY_CONFIG.contact.phone.replace(/\s+/g, '')}`} className="hover:text-white">
                  {COMPANY_CONFIG.contact.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-accent-500 shrink-0" />
                <a href={`mailto:${COMPANY_CONFIG.contact.email}`} className="hover:text-white">
                  {COMPANY_CONFIG.contact.email}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-accent-500 shrink-0" />
                <span>{COMPANY_CONFIG.contact.workingHours}</span>
              </p>
            </div>

            <div className="pt-2 border-t border-brand-900">
              <p className="text-[11px] font-semibold text-white">Grievance Redressal:</p>
              <p className="text-[11px] text-slate-400">{COMPANY_CONFIG.grievanceOfficer.name}</p>
              <a href={`mailto:${COMPANY_CONFIG.grievanceOfficer.email}`} className="text-[11px] text-accent-400 hover:underline">
                {COMPANY_CONFIG.grievanceOfficer.email}
              </a>
            </div>
          </div>
        </div>

        {/* Regulatory & Security Warning Notice */}
        <div className="my-8 p-4 bg-brand-900/40 rounded-2xl border border-brand-800 text-xs text-slate-400 space-y-2">
          <div className="flex items-center gap-2 text-amber-400 font-semibold text-xs">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Fraud Prevention & Customer Protection Advisory</span>
          </div>
          <p className="leading-relaxed">
            Please note: Pragati Business Finance or its executives will NEVER ask you to pay advance cash, file processing deposits into personal bank accounts, share internet banking OTPs, debit/credit card PINs, or confidential banking passwords. If anyone claiming to represent us asks for advance cash, please report immediately to our Grievance Officer at {COMPANY_CONFIG.grievanceOfficer.email}.
          </p>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {COMPANY_CONFIG.name}. All rights reserved. Operating as a Business Loan DSA in Bihar.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <Link href="/privacy-policy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/terms-and-conditions" className="hover:text-slate-300 transition-colors">
              Terms & Conditions
            </Link>
            <span>•</span>
            <Link href="/disclaimer" className="hover:text-slate-300 transition-colors">
              DSA Disclaimer
            </Link>
            <span>•</span>
            <Link href="/grievance-redressal" className="hover:text-slate-300 transition-colors">
              Grievance Redressal Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
