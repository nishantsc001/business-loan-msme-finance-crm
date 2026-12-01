import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { 
  Building2, 
  MapPin, 
  ShieldCheck, 
  CheckCircle2, 
  Users, 
  Landmark, 
  Briefcase, 
  ArrowRight,
  Phone,
  Mail 
} from 'lucide-react';
import { COMPANY_CONFIG } from '@/lib/config';
import { T } from '@/components/BilingualText';

export const metadata: Metadata = {
  title: `About Us | ${COMPANY_CONFIG.name} - Bihar's Business Loan Facilitator`,
  description: `Learn about ${COMPANY_CONFIG.name}, operating across Bihar. An authorized Direct Selling Agent (DSA) facilitating commercial business loans from ₹10L to ₹1 Crore.`,
};

export default function AboutUsPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-brand-950 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-400 bg-accent-500/20 px-3 py-1 rounded-full border border-accent-500/30">
              <T en="Pan-Bihar Operations" hi="पैन-बिहार कार्यक्षेत्र" />
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              <T en="Rooted in Bihar. Dedicated to Enterprise Growth." hi="बिहार की जड़ों से जुड़ा। व्यापारिक विकास के लिए समर्पित।" />
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              <T
                en="We operate as a professional Direct Selling Agent (DSA) bridging Bihar's ambitious small and medium enterprises with leading institutional Banks and NBFCs across India."
                hi="हम एक पेशेवर डायरेक्ट सेलिंग एजेंट (DSA) हैं जो बिहार के छोटे और मध्यम उद्यमों को भारत के प्रमुख बैंकों और NBFCs से जोड़ते हैं।"
              />
            </p>
          </div>
        </div>
      </section>

      {/* Intermediary Disclosure */}
      <div className="bg-slate-100 border-b border-slate-200 py-3.5 px-4 text-xs text-slate-700">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
          <ShieldCheck className="w-4 h-4 text-accent-600 shrink-0" />
          <span>
            <T
              en={<><strong>Official Intermediary Disclosure:</strong> {COMPANY_CONFIG.name} is a financial intermediary / DSA channel partner. We are NOT a bank or NBFC. We do not provide credit directly. All loan assessments and approvals are conducted solely by our associated RBI-regulated lenders.</>}
              hi={<><strong>आधिकारिक मध्यस्थ सूचना:</strong> {COMPANY_CONFIG.name} एक वित्तीय मध्यस्थ / DSA चैनल पार्टनर है। हम बैंक या NBFC नहीं हैं और सीधे लोन नहीं देते हैं। सभी लोन मूल्यांकन और स्वीकृति हमारे सहयोगी RBI-पंजीकृत बैंकों द्वारा किए जाते हैं।</>}
            />
          </span>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-accent-600 bg-accent-50 px-3 py-1 rounded-full">
                <T en="Our Story & Mission" hi="हमारा उद्देश्य" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-900 tracking-tight">
                <T en="Addressing the MSME Credit Gap Across Bihar" hi="बिहार भर में MSME क्रेडिट की कमी को दूर करना" />
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                <T
                  en={`Headquartered at Rai Kashinath More in Gaya with coordination facilities on Fraser Road, Patna, ${COMPANY_CONFIG.name} was established with a clear mandate: to help regional entrepreneurs access formal institutional credit without confusion, unnecessary bureaucracy, or deceptive promises.`}
                  hi={`बिहार में मजबूत उपस्थिति के साथ ${COMPANY_CONFIG.name} की स्थापना एक स्पष्ट उद्देश्य से की गई थी: क्षेत्रीय व्यापारियों को बिना किसी भ्रम, जटिल प्रक्रिया या झूठे वादों के औपचारिक बैंक लोन दिलाने में सहायता करना।`}
                />
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                <T
                  en="Entrepreneurs across Bihar often face credit hurdles not due to poor business fundamentals, but because of improper documentation, mismatch between GST and banking credits, or applying at institutional branches whose underwriting parameters do not fit their trade profile. We bring clarity and structured packaging to every loan dossier."
                  hi="बिहार के व्यापारियों को अक्सर ऋण में परेशानी खराब व्यापार की वजह से नहीं, बल्कि अधूरे दस्तावेजों, GST और बैंक स्टेटमेंट के मिलान न होने या गलत बैंक में आवेदन करने के कारण होती है। हम हर फाइल को व्यवस्थित तरीके से तैयार करते हैं।"
                />
              </p>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <h4 className="font-bold text-brand-900 text-sm mb-1">
                    <T en="Zero Upfront Charges" hi="जीरो अग्रिम शुल्क" />
                  </h4>
                  <p className="text-xs text-slate-500">
                    <T en="We never ask borrowers for advance consultancy or registration cash." hi="हम ग्राहकों से कभी भी अग्रिम सलाह या रजिस्ट्रेशन शुल्क नहीं लेते।" />
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <h4 className="font-bold text-brand-900 text-sm mb-1">
                    <T en="Statewide Reach" hi="पूरे राज्य में पहुंच" />
                  </h4>
                  <p className="text-xs text-slate-500">
                    <T en="Doorstep document assistance across all 38 Bihar districts." hi="बिहार के सभी 38 जिलों में डोरस्टेप दस्तावेज़ सहायता।" />
                  </p>
                </div>
              </div>
            </div>

            {/* Office Profile Card */}
            <div className="bg-brand-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-brand-800 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-accent-600 flex items-center justify-center font-bold text-white shadow-md">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{COMPANY_CONFIG.name}</h3>
                  <p className="text-xs text-accent-400 font-medium">Headquarters: Gaya, Bihar</p>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-brand-800 text-xs">
                <div>
                  <span className="text-slate-400 block mb-1">Registered Operational Address:</span>
                  <p className="text-slate-200 font-medium">
                    {COMPANY_CONFIG.headquarters.street}, {COMPANY_CONFIG.headquarters.city}, Bihar {COMPANY_CONFIG.headquarters.pincode}
                  </p>
                </div>

                <div>
                  <span className="text-slate-400 block mb-1">Patna Coordination Office:</span>
                  <p className="text-slate-200 font-medium">
                    {COMPANY_CONFIG.patnaBranch.street}, {COMPANY_CONFIG.patnaBranch.city}, Bihar {COMPANY_CONFIG.patnaBranch.pincode}
                  </p>
                </div>

                <div>
                  <span className="text-slate-400 block mb-1">Official Telephone & Enquiries:</span>
                  <p className="text-slate-200 font-medium">{COMPANY_CONFIG.contact.phone} / {COMPANY_CONFIG.contact.mobileWhatsApp}</p>
                </div>

                <div>
                  <span className="text-slate-400 block mb-1">Operating Hours:</span>
                  <p className="text-slate-200 font-medium">{COMPANY_CONFIG.contact.workingHours}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-brand-800">
                <Link
                  href="/apply"
                  className="w-full py-3.5 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <span>Apply for Loan Evaluation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-600 bg-accent-50 px-3 py-1 rounded-full border border-accent-100">
              Key Leadership & Grievance
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-brand-900 tracking-tight">
              Experienced Financial Leadership
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600">
              Dedicated credit professionals guiding Bihar entrepreneurs through institutional loan options and file structuring.
            </p>
          </div>

          <div className="max-w-2xl mx-auto bg-slate-50 rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-6">
            <div className="w-24 h-24 rounded-2xl bg-brand-900 text-white flex items-center justify-center font-extrabold text-2xl shadow-lg shrink-0 border-2 border-accent-500">
              GJ
            </div>
            <div className="space-y-2 text-center sm:text-left">
              <h3 className="text-xl font-bold text-brand-900">Gopikant Jha</h3>
              <p className="text-xs font-semibold text-accent-700 uppercase tracking-wider">
                Principal Director & Grievance Redressal Officer
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Over 15+ years of extensive financial advisory and credit facilitation experience across Bihar’s commercial corridors, agro-processing clusters, and wholesale distribution networks.
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs font-medium text-slate-700">
                <a href="tel:+919934629880" className="flex items-center gap-1.5 hover:text-accent-700 transition-colors">
                  <Phone className="w-3.5 h-3.5 text-accent-600" /> +91 99346 29880
                </a>
                <a href="mailto:goikant77@gmail.com" className="flex items-center gap-1.5 hover:text-accent-700 transition-colors">
                  <Mail className="w-3.5 h-3.5 text-accent-600" /> goikant77@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-900 tracking-tight">
              Our Core Operational Commitments
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600">
              The fundamental principles that govern our interactions with businesses and lending institutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-accent-600 font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-brand-900">Absolute Transparency</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                We clearly disclose all lender interest rate ranges, processing charges, and documentation prerequisites upfront. We never make false sanction promises.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-accent-600 font-bold">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-brand-900">Enterprise Respect</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                We understand the seasonal and local realities of Bihar businesses—from grain mandi harvesting cycles in Gulabbagh to festival stock cycles in Patna.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-accent-600 font-bold">
                <Landmark className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-brand-900">Institutional Diligence</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                We uphold strict compliance with RBI lending guidelines, data protection standards, and institutional underwriting codes of conduct.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
