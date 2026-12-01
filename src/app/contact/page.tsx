import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  Send, 
  MessageSquare,
  AlertCircle 
} from 'lucide-react';
import { COMPANY_CONFIG } from '@/lib/config';
import { T } from '@/components/BilingualText';

export const metadata: Metadata = {
  title: `Contact Us | ${COMPANY_CONFIG.name}`,
  description: `Contact ${COMPANY_CONFIG.name} for Pan-Bihar business loan assistance. Phone, WhatsApp, email, and office details.`,
};

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-brand-950 text-white py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-400 bg-accent-500/20 px-3 py-1 rounded-full border border-accent-500/30">
              <T en="Get In Touch" hi="संपर्क करें" />
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              <T en="Connect With Our Business Finance Team" hi="हमारी बिज़नेस फाइनेंस टीम से जुड़ें" />
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              <T
                en="Have questions regarding business loan options, documentation criteria, or our Bihar-wide DSA services? Reach out directly to our loan specialists."
                hi="क्या आपके पास बिज़नेस लोन विकल्पों, दस्तावेजों या पूरे बिहार में हमारी सेवाओं से जुड़े कोई सवाल हैं? सीधे हमारे विशेषज्ञों से संपर्क करें।"
              />
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Details Column */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-brand-900 mb-6">Headquarters & Branches</h3>
                
                <div className="space-y-6">
                  {/* Gaya HQ */}
                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center gap-2 text-brand-900 font-bold text-sm">
                      <MapPin className="w-4 h-4 text-accent-600 shrink-0" />
                      <span>Gaya Headquarters</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {COMPANY_CONFIG.headquarters.street},<br />
                      {COMPANY_CONFIG.headquarters.city}, Bihar - {COMPANY_CONFIG.headquarters.pincode}
                    </p>
                    <div className="pt-2 text-xs text-slate-500 border-t border-slate-200/60">
                      <span>Landmark: Near Rai Kashinath More, AP Colony</span>
                    </div>
                  </div>

                  {/* Patna Branch */}
                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center gap-2 text-brand-900 font-bold text-sm">
                      <MapPin className="w-4 h-4 text-accent-600 shrink-0" />
                      <span>Patna Regional Coordination</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {COMPANY_CONFIG.patnaBranch.street},<br />
                      {COMPANY_CONFIG.patnaBranch.city}, Bihar - {COMPANY_CONFIG.patnaBranch.pincode}
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct Channels */}
              <div className="p-6 rounded-2xl bg-brand-900 text-white space-y-4">
                <h4 className="font-bold text-sm text-white">Direct Advisory Helplines</h4>
                <div className="space-y-3 text-xs">
                  <p className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-accent-400" />
                    <span>General Line: {COMPANY_CONFIG.contact.phone}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <MessageSquare className="w-4 h-4 text-accent-400" />
                    <span>WhatsApp: {COMPANY_CONFIG.contact.mobileWhatsApp}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-accent-400" />
                    <span>Email: {COMPANY_CONFIG.contact.email}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-accent-400" />
                    <span>{COMPANY_CONFIG.contact.workingHours}</span>
                  </p>
                </div>
              </div>

              {/* Grievance Officer */}
              <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950 space-y-2">
                <span className="font-bold block text-amber-900">Grievance Redressal Officer</span>
                <p>Officer: {COMPANY_CONFIG.grievanceOfficer.name}</p>
                <p>Designation: {COMPANY_CONFIG.grievanceOfficer.designation}</p>
                <p>Email: {COMPANY_CONFIG.grievanceOfficer.email}</p>
                <p>Telephone: {COMPANY_CONFIG.grievanceOfficer.phone}</p>
              </div>
            </div>

            {/* Quick Contact / Loan Enquiry Routing */}
            <div className="lg:col-span-2 bg-slate-50 rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-accent-600 bg-accent-50 px-3 py-1 rounded-full">
                Fast Track Advisory
              </span>
              <h3 className="text-2xl font-bold text-brand-900 mt-3 mb-2">
                Apply Online or Request a Callback
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mb-8 leading-relaxed">
                If you are looking for business funding from ₹10 Lakh to ₹1 Crore, we recommend completing our structured 5-step application to capture your turnover and banking profile accurately.
              </p>

              <div className="p-6 bg-white rounded-2xl border border-slate-200 mb-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent-50 text-accent-600 flex items-center justify-center font-bold">
                    <Send className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-900 text-sm">Need a Business Loan Immediately?</h4>
                    <p className="text-xs text-slate-500">Submit your 5-step profile for matching with associated lenders.</p>
                  </div>
                </div>

                <Link
                  href="/apply"
                  className="w-full py-3.5 rounded-xl bg-accent-600 hover:bg-accent-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <span>Open 5-Step Application Form</span>
                </Link>
              </div>

              <div className="p-6 bg-white rounded-2xl border border-slate-200 space-y-3 text-xs text-slate-600">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Important Borrower Advisory</span>
                </div>
                <p className="leading-relaxed">
                  Pragati Business Finance will NEVER ask you to deposit money into individual personal accounts or share confidential OTPs or banking login passwords. All official correspondence originates from {COMPANY_CONFIG.contact.email}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
