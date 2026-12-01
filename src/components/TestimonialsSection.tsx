'use client';

import React from 'react';
import { TestimonialItem } from '@/lib/types';
import { Quote, CheckCircle, MapPin, Building } from 'lucide-react';
import { useLanguage } from './LanguageContext';

export function TestimonialsSection({ testimonials }: { testimonials: TestimonialItem[] }) {
  const { isHi } = useLanguage();
  // Only display section if genuine permissioned testimonials exist
  const validTestimonials = testimonials.filter(t => t.isActive && t.isPermissioned);

  if (validTestimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-12 sm:py-16 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-50 text-accent-700 text-xs font-semibold mb-3">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>{isHi ? 'सत्यापित ग्राहक अनुभव' : 'Verified Business Client Feedback'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-900 tracking-tight">
            {isHi ? 'बिहार के प्रमुख व्यापारियों का भरोसा' : 'Trusted by Commercial Enterprises in Bihar'}
          </h2>
          <p className="mt-3 text-sm text-slate-600 leading-relaxed">
            {isHi
              ? 'MSME उद्यमियों, मिल मालिकों और थोक वितरकों की वास्तविक प्रतिक्रिया जिनकी हमने लोन आवेदन प्रक्रिया में सहायता की।'
              : 'Real feedback from MSME entrepreneurs, mill owners, and distributors whom we assisted through their institutional loan application process.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {validTestimonials.map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between"
            >
              <div>
                <Quote className="w-10 h-10 text-accent-200 mb-4" />
                <p className="text-sm sm:text-base text-slate-700 italic leading-relaxed mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-brand-900 text-sm">{item.clientName}</h4>
                  <p className="text-xs text-slate-500 font-medium flex items-center gap-1.5 mt-0.5">
                    <Building className="w-3 h-3 text-slate-400" />
                    <span>{item.businessName}</span>
                  </p>
                  <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-accent-600" />
                    <span>{item.district}, Bihar • {item.businessType}</span>
                  </p>
                </div>

                <div className="text-right">
                  <span className="inline-block text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                    {isHi ? 'स्वीकृत सुविधा' : 'Facilitated Facility'}
                  </span>
                  <p className="text-xs font-bold text-accent-700">
                    ₹{item.sanctionAmountLakhs} {isHi ? 'लाख' : 'Lakhs'}
                  </p>
                  <p className="text-[10px] text-slate-400">{item.loanProduct}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-slate-500">
            {isHi
              ? '* ग्राहक की लिखित अनुमति से प्रकाशित। अंतिम लोन शर्तें संबंधित बैंक/NBFC के वित्तीय मूल्यांकन पर निर्भर करती हैं।'
              : '* Client feedback published with documented permission. Sanction terms vary according to individual financial assessment by associated institutional lenders.'}
          </p>
        </div>
      </div>
    </section>
  );
}
