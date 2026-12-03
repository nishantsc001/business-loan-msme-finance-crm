'use client';

import React from 'react';
import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';
import { useLanguage } from './LanguageContext';

interface ProductCardProps {
  title: string;
  badge: string;
  shortDescription: string;
  minAmount: string;
  maxAmount: string;
  tenure: string;
  roi: string;
  features: string[];
  slug: string;
  image?: string;
  popular?: boolean;
}

const PRODUCT_HI: Record<string, {
  title: string;
  badge: string;
  shortDescription: string;
  minAmount: string;
  maxAmount: string;
  tenure: string;
  roi: string;
  features: string[];
}> = {
  'unsecured-business-loan': {
    title: 'अनसिक्योर्ड बिज़नेस लोन',
    badge: 'बिना किसी गारंटी के',
    shortDescription: 'प्रॉपर्टी या ज़मीन गिरवी रखे बिना तेज़ वर्किंग कैपिटल और व्यापार विस्तार लोन (पात्रता के अधीन)।',
    minAmount: '₹10 लाख',
    maxAmount: '₹50 लाख',
    tenure: '12 से 48 महीने',
    roi: '13.5% सालाना से*',
    features: [
      'किसी प्रॉपर्टी या ज़मीन की गारंटी नहीं',
      'बिज़नेस टर्नओवर और बैंक कैश फ्लो के आधार पर मंजूरी',
      'कम दस्तावेज़ और तेज़ प्रोसेसिंग'
    ]
  },
  'secured-business-loan': {
    title: 'सिक्योर्ड बिज़नेस लोन',
    badge: 'उच्च लिमिट एवं कम ब्याज',
    shortDescription: 'बड़े व्यापार विस्तार या प्लांट अपग्रेड के लिए प्रॉपर्टी/संपत्ति के आधार पर कम ब्याज दर वाला लोन।',
    minAmount: '₹15 लाख',
    maxAmount: '₹1 करोड़',
    tenure: '24 से 84 महीने',
    roi: '10.75% सालाना से*',
    features: [
      'अनसिक्योर्ड लोन की तुलना में काफी कम ब्याज दर',
      'लंबी अवधि जिससे मासिक EMI का बोझ कम रहे',
      'मशीनरी और प्लांट विस्तार के लिए उत्तम'
    ]
  },
  'msme-loan': {
    title: 'MSME बिज़नेस लोन',
    badge: 'सरकारी योजना अनुरूप',
    shortDescription: 'बिहार में वैध उद्यम (Udyam) पंजीकृत सूक्ष्म, लघु और मध्यम उद्यमों के लिए विशेष फाइनेंस विकल्प।',
    minAmount: '₹10 लाख',
    maxAmount: '₹1 करोड़',
    tenure: '12 से 60 महीने',
    roi: '11.25% सालाना से*',
    features: [
      'प्रमुख बैंकों की प्राथमिकता क्षेत्र (PSL) नीति के अनुरूप',
      'चयनित बैंकों में प्रोसेसिंग शुल्क पर विशेष छूट',
      'मशीनरी टर्म लोन और कैश क्रेडिट (CC) सुविधा'
    ]
  },
  'loan-against-property': {
    title: 'लोन अगेंस्ट प्रॉपर्टी (LAP)',
    badge: 'सबसे लंबी अवधि (10 वर्ष तक)',
    shortDescription: 'बिहार में रिहायशी या कमर्शियल प्रॉपर्टी गिरवी रखकर ₹1 करोड़ तक की सबसे कम EMI वाली फंडिंग।',
    minAmount: '₹15 लाख',
    maxAmount: '₹1 करोड़',
    tenure: '36 से 120 महीने',
    roi: '9.99% सालाना से*',
    features: [
      '10 साल तक की अवधि से सबसे हल्की मासिक किस्त',
      'प्रॉपर्टी बाजार मूल्य का उच्च LTV (लोन-टू-वैल्यू)',
      'व्यापार विस्तार और महंगे कर्ज चुकाने के लिए श्रेष्ठ'
    ]
  }
};

export function ProductCard({
  title,
  badge,
  shortDescription,
  minAmount,
  maxAmount,
  tenure,
  roi,
  features,
  slug,
  image,
  popular = false
}: ProductCardProps) {
  const { isHi } = useLanguage();
  const hi = isHi ? PRODUCT_HI[slug] : undefined;

  const displayTitle = hi ? hi.title : title;
  const displayBadge = hi ? hi.badge : badge;
  const displayDesc = hi ? hi.shortDescription : shortDescription;
  const displayMin = hi ? hi.minAmount : minAmount;
  const displayMax = hi ? hi.maxAmount : maxAmount;
  const displayTenure = hi ? hi.tenure : tenure;
  const displayRoi = hi ? hi.roi : roi;
  const displayFeatures = hi ? hi.features : features;

  return (
    <div className={`relative flex flex-col bg-white rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border ${popular ? 'border-accent-500 shadow-lg shadow-accent-500/5 ring-1 ring-accent-500/20' : 'border-slate-200 shadow-sm'}`}>
      {popular && (
        <div className="absolute top-3 left-4 z-10 bg-accent-600 text-white text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full shadow-md">
          {isHi ? 'बिहार में सबसे लोकप्रिय' : 'Most In-Demand in Bihar'}
        </div>
      )}

      {image && (
        <div className="relative h-44 w-full overflow-hidden bg-slate-100">
          <img
            src={image}
            alt={displayTitle}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
          <span className="absolute bottom-3 left-4 text-xs font-semibold text-white bg-black/40 backdrop-blur-md px-2.5 py-0.5 rounded-lg border border-white/20">
            {displayBadge}
          </span>
        </div>
      )}

      <div className="p-6 sm:p-7 flex flex-col flex-1">
        <div className="mb-3">
          {!image && (
            <span className="inline-block text-xs font-semibold text-accent-700 bg-accent-50 px-2.5 py-1 rounded-lg mb-2">
              {displayBadge}
            </span>
          )}
          <h3 className="text-xl font-bold text-brand-900 tracking-tight leading-snug">{displayTitle}</h3>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5 min-h-[38px]">
          {displayDesc}
        </p>

        {/* Metrics Row */}
        <div className="grid grid-cols-2 gap-2.5 p-3.5 bg-slate-50 rounded-2xl mb-5 text-xs border border-slate-100">
          <div>
            <span className="block text-slate-400 font-medium text-[10px] uppercase">
              {isHi ? 'लोन राशि' : 'Loan Quantum'}
            </span>
            <span className="font-bold text-brand-900 text-xs sm:text-sm">{displayMin} - {displayMax}</span>
          </div>
          <div>
            <span className="block text-slate-400 font-medium text-[10px] uppercase">
              {isHi ? 'अवधि' : 'Tenure'}
            </span>
            <span className="font-bold text-brand-900 text-xs sm:text-sm">{displayTenure}</span>
          </div>
          <div>
            <span className="block text-slate-400 font-medium text-[10px] uppercase">
              {isHi ? 'सांकेतिक ब्याज' : 'Indicative ROI'}
            </span>
            <span className="font-bold text-accent-600 text-xs sm:text-sm">{displayRoi}</span>
          </div>
          <div>
            <span className="block text-slate-400 font-medium text-[10px] uppercase">
              {isHi ? 'ऋणदाता' : 'Lenders'}
            </span>
            <span className="font-bold text-slate-700 text-xs sm:text-sm">
              {isHi ? 'बैंक और NBFC' : 'Banks & NBFCs'}
            </span>
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-6 flex-1">
          <span className="block text-[11px] font-bold text-slate-900 uppercase tracking-wider mb-2.5">
            {isHi ? 'मुख्य विशेषताएं:' : 'Key Highlights:'}
          </span>
          <ul className="space-y-2 text-xs text-slate-600">
            {displayFeatures.slice(0, 3).map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-accent-600 shrink-0 mt-0.5" />
                <span className="leading-snug">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3 mt-auto">
          <Link
            href={`/${slug}`}
            className="text-xs font-bold text-brand-900 hover:text-accent-600 flex items-center gap-1 transition-colors"
          >
            <span>{isHi ? 'विवरण देखें' : 'Details'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <Link
            href={`/apply?product=${slug.replace(/-/g, '_')}`}
            className="px-4 py-2 min-h-[40px] inline-flex items-center justify-center rounded-xl bg-brand-900 hover:bg-brand-800 text-white font-semibold text-xs transition-colors shadow-sm"
          >
            {isHi ? 'आवेदन करें' : 'Apply Now'}
          </Link>
        </div>
      </div>
    </div>
  );
}
