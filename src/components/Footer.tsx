'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  Lock, 
  AlertTriangle 
} from 'lucide-react';
import { COMPANY_CONFIG } from '@/lib/config';
import { useLanguage } from './LanguageContext';

export function Footer() {
  const { isHi } = useLanguage();
  const pathname = usePathname();

  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="bg-brand-950 text-slate-300 pt-14 pb-8 border-t border-brand-900">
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
                <span className="text-xl font-bold text-white tracking-tight">
                  {isHi ? 'प्रगति बिज़नेस फाइनेंस' : COMPANY_CONFIG.name}
                </span>
                <p className="text-xs text-accent-400 font-medium">
                  {isHi ? 'बिज़नेस फाइनेंस मध्यस्थ (DSA)' : 'Business Finance Intermediary (DSA)'}
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {isHi
                ? 'हम एक स्थापित डायरेक्ट सेलिंग एजेंट (DSA) हैं जो बिहार के सभी 38 जिलों में उद्यमियों, राइस व फ्लोर मिलों, निर्माताओं, थोक विक्रेताओं और खुदरा व्यापारियों के लिए कमर्शियल बिज़नेस लोन, MSME फाइनेंस और लोन अगेंस्ट प्रॉपर्टी की सुविधा प्रदान करते हैं।'
                : 'We are an established Direct Selling Agent (DSA) facilitating commercial business loans, MSME finance, and loan against property for entrepreneurs, rice & flour mills, manufacturers, wholesalers, and retailers across all 38 districts of Bihar.'}
            </p>

            <div className="p-3.5 bg-brand-900/60 rounded-xl border border-brand-800/80 text-xs text-slate-300 space-y-1.5">
              <div className="flex items-center gap-2 text-accent-400 font-semibold">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{isHi ? 'वैधानिक मध्यस्थ सूचना' : 'Statutory Intermediary Notice'}</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-400">
                {isHi
                  ? `${COMPANY_CONFIG.name} एक स्वतंत्र लोन सुविधा प्रदाता है और बैंक, NBFC या प्रत्यक्ष ऋणदाता होने का दावा नहीं करता है। हम कोई अग्रिम शुल्क नहीं लेते। सभी लोन की मंजूरी, ब्याज दर और वितरण केवल सहयोगी RBI-पंजीकृत बैंकों द्वारा तय किए जाते हैं।`
                  : `${COMPANY_CONFIG.name} is an independent loan facilitator and does NOT claim to be a bank, NBFC, or direct lender. We do not charge upfront fees. All loan sanctions, interest rates, and disbursements are governed entirely by respective RBI-registered lending partners.`}
              </p>
            </div>

            <div className="pt-2 text-xs text-slate-400 flex items-center gap-4">
              <span>{isHi ? 'अनुरोध पर पंजीकरण विवरण उपलब्ध' : 'CIN/Trade Reg. Available on Request'}</span>
              <span>•</span>
              <Link href="/admin/login" className="text-slate-400 hover:text-white flex items-center gap-1 transition-colors">
                <Lock className="w-3 h-3" /> {isHi ? 'स्टाफ पोर्टल' : 'Staff Portal'}
              </Link>
            </div>
          </div>

          {/* Col 3: Loan Products */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {isHi ? 'लोन उत्पाद' : 'Loan Products'}
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/business-loan" className="hover:text-accent-400 transition-colors">
                  {isHi ? 'बिज़नेस लोन विवरण' : 'Business Loans Overview'}
                </Link>
              </li>
              <li>
                <Link href="/unsecured-business-loan" className="hover:text-accent-400 transition-colors">
                  {isHi ? 'अनसिक्योर्ड बिज़नेस लोन' : 'Unsecured Business Loan'}
                </Link>
              </li>
              <li>
                <Link href="/secured-business-loan" className="hover:text-accent-400 transition-colors">
                  {isHi ? 'सिक्योर्ड बिज़नेस लोन' : 'Secured Business Loan'}
                </Link>
              </li>
              <li>
                <Link href="/msme-loan" className="hover:text-accent-400 transition-colors">
                  {isHi ? 'MSME बिज़नेस फाइनेंस' : 'MSME Business Finance'}
                </Link>
              </li>
              <li>
                <Link href="/loan-against-property" className="hover:text-accent-400 transition-colors">
                  {isHi ? 'लोन अगेंस्ट प्रॉपर्टी (LAP)' : 'Loan Against Property (LAP)'}
                </Link>
              </li>
              <li>
                <Link href="/emi-calculator" className="hover:text-accent-400 transition-colors">
                  {isHi ? 'बिज़नेस लोन EMI कैलकुलेटर' : 'Business Loan EMI Calculator'}
                </Link>
              </li>
              <li>
                <Link href="/apply" className="text-accent-400 font-semibold hover:underline">
                  {isHi ? 'ऑनलाइन लोन आवेदन →' : 'Online Loan Application →'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Bihar Operational Hubs */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {isHi ? 'बिहार में सेवा क्षेत्र' : 'Coverage in Bihar'}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {isHi
                ? 'हम बिहार के सभी 38 जिलों में सक्रिय और डोरस्टेप दस्तावेज़ सहायता प्रदान करते हैं:'
                : 'We provide active on-ground and doorstep documentation assistance across all 38 districts of Bihar, including:'}
            </p>
            <div className="flex flex-wrap gap-1.5 text-[11px] text-slate-300">
              <span className="bg-brand-900 px-2 py-1 rounded">{isHi ? 'गया' : 'Gaya'}</span>
              <span className="bg-brand-900 px-2 py-1 rounded">{isHi ? 'पटना' : 'Patna'}</span>
              <span className="bg-brand-900 px-2 py-1 rounded">{isHi ? 'मुजफ्फरपुर' : 'Muzaffarpur'}</span>
              <span className="bg-brand-900 px-2 py-1 rounded">{isHi ? 'भागलपुर' : 'Bhagalpur'}</span>
              <span className="bg-brand-900 px-2 py-1 rounded">{isHi ? 'पूर्णिया' : 'Purnia'}</span>
              <span className="bg-brand-900 px-2 py-1 rounded">{isHi ? 'दरभंगा' : 'Darbhanga'}</span>
              <span className="bg-brand-900 px-2 py-1 rounded">{isHi ? 'बेगूसराय' : 'Begusarai'}</span>
              <span className="bg-brand-900 px-2 py-1 rounded">{isHi ? 'रोहतास' : 'Rohtas'}</span>
              <span className="bg-brand-900 px-2 py-1 rounded">{isHi ? 'नालंदा' : 'Nalanda'}</span>
              <span className="bg-brand-900 px-2 py-1 rounded">{isHi ? 'औरंगाबाद' : 'Aurangabad'}</span>
              <span className="bg-brand-900 px-2 py-1 rounded">{isHi ? 'भोजपुर' : 'Bhojpur'}</span>
              <span className="bg-brand-900 px-2 py-1 rounded">{isHi ? '+ 27 अन्य जिले' : '+ 27 More Districts'}</span>
            </div>
          </div>

          {/* Col 5: Head Office & Grievance */}
          <div className="space-y-3 text-xs">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {isHi ? 'कार्यालय एवं संपर्क' : 'Head Office & Contact'}
            </h3>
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
              <p className="text-[11px] font-semibold text-white">
                {isHi ? 'शिकायत निवारण अधिकारी:' : 'Grievance Redressal:'}
              </p>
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
            <span>{isHi ? 'धोखाधड़ी से बचाव एवं ग्राहक सुरक्षा सूचना' : 'Fraud Prevention & Customer Protection Advisory'}</span>
          </div>
          <p className="leading-relaxed">
            {isHi
              ? `कृपया ध्यान दें: प्रगति बिज़नेस फाइनेंस या हमारे प्रतिनिधि आपसे कभी भी व्यक्तिगत बैंक खाते में अग्रिम नकद जमा करने, इंटरनेट बैंकिंग OTP, डेबिट/क्रेडिट कार्ड पिन या गोपनीय पासवर्ड साझा करने के लिए नहीं कहेंगे। यदि कोई अग्रिम पैसे मांगता है, तो तुरंत ${COMPANY_CONFIG.grievanceOfficer.email} पर शिकायत करें।`
              : `Please note: Pragati Business Finance or its executives will NEVER ask you to pay advance cash, file processing deposits into personal bank accounts, share internet banking OTPs, debit/credit card PINs, or confidential banking passwords. If anyone claiming to represent us asks for advance cash, please report immediately to our Grievance Officer at ${COMPANY_CONFIG.grievanceOfficer.email}.`}
          </p>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {COMPANY_CONFIG.name}. {isHi ? 'सर्वाधिकार सुरक्षित। पूरे बिहार में बिज़नेस लोन DSA।' : 'All rights reserved. Operating as a Business Loan DSA in Bihar.'}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <Link href="/privacy-policy" className="hover:text-slate-300 transition-colors">
              {isHi ? 'गोपनीयता नीति' : 'Privacy Policy'}
            </Link>
            <span>•</span>
            <Link href="/terms-and-conditions" className="hover:text-slate-300 transition-colors">
              {isHi ? 'नियम और शर्तें' : 'Terms & Conditions'}
            </Link>
            <span>•</span>
            <Link href="/disclaimer" className="hover:text-slate-300 transition-colors">
              {isHi ? 'DSA अस्वीकरण' : 'DSA Disclaimer'}
            </Link>
            <span>•</span>
            <Link href="/grievance-redressal" className="hover:text-slate-300 transition-colors">
              {isHi ? 'शिकायत निवारण नीति' : 'Grievance Redressal Policy'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
