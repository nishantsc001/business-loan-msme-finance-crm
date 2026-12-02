'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Flame, ArrowRight } from 'lucide-react';
import { useLanguage } from './LanguageContext';

interface TickerItem {
  id: string;
  badge: string;
  badgeHi: string;
  badgeColor?: string;
  title: string;
  titleHi: string;
  rate?: string;
  rateHi?: string;
  highlight?: string;
  highlightHi?: string;
}

const TICKER_ITEMS: TickerItem[] = [
  {
    id: 'news-1',
    badge: 'BIHAR MSME ALERT',
    badgeHi: 'बिहार MSME अलर्ट',
    badgeColor: 'bg-red-500 text-white',
    title: 'CGTMSE Collateral-Free Loans Upto ₹1 Crore for Bihar Enterprises & Traders',
    titleHi: 'बिहार के व्यापारियों और MSMEs के लिए ₹1 करोड़ तक बिना गारंटी (CGTMSE) लोन',
    highlight: 'Zero Property Mortgage',
    highlightHi: 'बिना प्रॉपर्टी गिरवी',
  },
  {
    id: 'bank-sbi',
    badge: 'SBI SME',
    badgeHi: 'SBI SME',
    title: 'State Bank of India MSME Loan',
    titleHi: 'स्टेट बैंक ऑफ इंडिया (SBI) MSME लोन',
    rate: 'Starting @ 9.25% p.a.*',
    rateHi: 'शुरुआत 9.25% सालाना*',
    highlight: 'Lowest PSU Rates',
    highlightHi: 'सबसे कम ब्याज दर',
  },
  {
    id: 'news-2',
    badge: 'AGRO SPECIAL',
    badgeHi: 'एग्रो विशेष ऑफर',
    badgeColor: 'bg-emerald-500 text-white',
    title: 'Special Working Capital for Bihar Rice Mills, Dal Mills & Cold Storage',
    titleHi: 'बिहार के राइस मिल, दाल मिल और कोल्ड स्टोरेज के लिए विशेष वर्किंग कैपिटल',
    rate: 'From 9.40% p.a.*',
    rateHi: '9.40% सालाना से शुरू*',
    highlight: 'Priority Sector Scheme',
    highlightHi: 'प्राथमिकता क्षेत्र योजना',
  },
  {
    id: 'bank-bob',
    badge: 'BANK OF BARODA',
    badgeHi: 'बैंक ऑफ बड़ौदा',
    title: 'Baroda Yoddha & MSME Credit',
    titleHi: 'बैंक ऑफ बड़ौदा MSME क्रेडिट',
    rate: 'Starting @ 9.40% p.a.*',
    rateHi: 'शुरुआत 9.40% सालाना*',
    highlight: 'Quick In-Principle Sanction',
    highlightHi: 'तेज़ सैद्धांतिक मंजूरी',
  },
  {
    id: 'bank-pnb',
    badge: 'PNB',
    badgeHi: 'पीएनबी (PNB)',
    title: 'Punjab National Bank Vyapar Term Loan',
    titleHi: 'पंजाब नेशनल बैंक व्यापार टर्म लोन',
    rate: 'Starting @ 9.60% p.a.*',
    rateHi: 'शुरुआत 9.60% सालाना*',
    highlight: 'Working Capital Term Loan',
    highlightHi: 'वर्किंग कैपिटल लोन',
  },
  {
    id: 'bank-hdfc',
    badge: 'HDFC BANK',
    badgeHi: 'HDFC बैंक',
    title: 'HDFC Business Growth Credit',
    titleHi: 'HDFC बिज़नेस ग्रोथ क्रेडिट',
    rate: 'Starting @ 10.75% p.a.*',
    rateHi: 'शुरुआत 10.75% सालाना*',
    highlight: 'Fast Turnaround 3-5 Days',
    highlightHi: '3-5 दिनों में तेज़ प्रोसेसिंग',
  },
  {
    id: 'bank-icici',
    badge: 'ICICI BANK',
    badgeHi: 'ICICI बैंक',
    title: 'ICICI Commercial Enterprise Facility',
    titleHi: 'ICICI कमर्शियल एंटरप्राइज सुविधा',
    rate: 'Starting @ 11.00% p.a.*',
    rateHi: 'शुरुआत 11.00% सालाना*',
    highlight: 'High Quantum Overdraft',
    highlightHi: 'उच्च लिमिट ओवरड्राफ्ट',
  },
  {
    id: 'bank-axis',
    badge: 'AXIS BANK',
    badgeHi: 'AXIS बैंक',
    title: 'Axis Bank MSME Business Loan',
    titleHi: 'एक्सिस बैंक MSME बिज़नेस लोन',
    rate: 'Starting @ 11.25% p.a.*',
    rateHi: 'शुरुआत 11.25% सालाना*',
    highlight: 'Digital File Approval',
    highlightHi: 'डिजिटल फाइल अप्रूवल',
  },
  {
    id: 'nbfc-tata',
    badge: 'TATA CAPITAL',
    badgeHi: 'टाटा कैपिटल',
    title: 'Tata Capital Working Capital Finance',
    titleHi: 'टाटा कैपिटल वर्किंग कैपिटल फाइनेंस',
    rate: 'Starting @ 11.99% p.a.*',
    rateHi: 'शुरुआत 11.99% सालाना*',
    highlight: 'Collateral-Free Options',
    highlightHi: 'बिना गारंटी विकल्प',
  },
  {
    id: 'nbfc-bajaj',
    badge: 'BAJAJ FINSERV',
    badgeHi: 'बजाज फिनसर्व',
    title: 'Bajaj Finserv Enterprise Loan',
    titleHi: 'बजाज फिनसर्व एंटरप्राइज लोन',
    rate: 'Starting @ 12.50% p.a.*',
    rateHi: 'शुरुआत 12.50% सालाना*',
    highlight: 'Flexi Hybrid Term Limits',
    highlightHi: 'फ्लेक्सी टर्म लिमिट',
  },
  {
    id: 'nbfc-abfl',
    badge: 'ADITYA BIRLA',
    badgeHi: 'आदित्य बिड़ला',
    title: 'Aditya Birla Finance Business Credit',
    titleHi: 'आदित्य बिड़ला फाइनेंस बिज़नेस क्रेडिट',
    rate: 'Starting @ 12.00% p.a.*',
    rateHi: 'शुरुआत 12.00% सालाना*',
    highlight: 'Turnover-Based Sanction',
    highlightHi: 'टर्नओवर आधारित मंजूरी',
  },
  {
    id: 'nbfc-piramal',
    badge: 'PIRAMAL FINANCE',
    badgeHi: 'पिरामल फाइनेंस',
    title: 'Piramal Capital MSME Solutions',
    titleHi: 'पिरामल कैपिटल MSME समाधान',
    rate: 'Starting @ 11.75% p.a.*',
    rateHi: 'शुरुआत 11.75% सालाना*',
    highlight: 'Flexible 60M Tenure',
    highlightHi: '60 महीने तक आसान अवधि',
  },
  {
    id: 'nbfc-poonawalla',
    badge: 'POONAWALLA',
    badgeHi: 'पूनावाला फिनकॉर्प',
    title: 'Poonawalla Fincorp Business Credit',
    titleHi: 'पूनावाला फिनकॉर्प बिज़नेस क्रेडिट',
    rate: 'Starting @ 12.50% p.a.*',
    rateHi: 'शुरुआत 12.50% सालाना*',
    highlight: 'Minimal Paperwork',
    highlightHi: 'कम से कम दस्तावेज',
  },
  {
    id: 'nbfc-hero',
    badge: 'HERO FINCORP',
    badgeHi: 'हीरो फिनकॉर्प',
    title: 'Hero FinCorp Secured & Unsecured Loan',
    titleHi: 'हीरो फिनकॉर्प सिक्योर्ड व अनसिक्योर्ड लोन',
    rate: 'Starting @ 13.00% p.a.*',
    rateHi: 'शुरुआत 13.00% सालाना*',
    highlight: 'Quick Doorstep Service',
    highlightHi: 'तेज़ डोरस्टेप सेवा',
  },
  {
    id: 'news-3',
    badge: 'DSA ADVISORY',
    badgeHi: 'DSA सूचना',
    badgeColor: 'bg-accent-500 text-white',
    title: 'Zero Upfront Login & Advisory Fees Across All 38 Bihar Districts',
    titleHi: 'बिहार के सभी 38 जिलों में जीरो अग्रिम सलाह और लॉगिन शुल्क',
    highlight: 'Transparent DSA Process',
    highlightHi: 'पारदर्शी प्रक्रिया',
  }
];

export function LiveRateTicker() {
  const pathname = usePathname();
  const { isHi } = useLanguage();

  // Hide on admin routes
  if (pathname.startsWith('/admin')) {
    return null;
  }

  const renderItems = (prefix: string) =>
    TICKER_ITEMS.map((item) => (
      <Link
        key={`${prefix}-${item.id}`}
        href="/apply"
        className="inline-flex items-center gap-2 px-4 hover:text-accent-400 transition-colors whitespace-nowrap group shrink-0 relative z-10 cursor-pointer"
      >
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.badgeColor || 'bg-slate-800 text-slate-200 border border-slate-700'}`}>
          {isHi ? item.badgeHi : item.badge}
        </span>

        <span className="text-slate-200 font-medium group-hover:text-white transition-colors">
          {isHi ? item.titleHi : item.title}
        </span>

        {item.rate && (
          <span className="font-extrabold text-accent-400 bg-accent-950/60 px-2 py-0.5 rounded border border-accent-800/40">
            {isHi ? (item.rateHi || item.rate) : item.rate}
          </span>
        )}

        {item.highlight && (
          <span className="text-[10px] text-amber-300/90 font-semibold bg-amber-950/40 px-1.5 py-0.5 rounded border border-amber-800/30">
            {isHi ? (item.highlightHi || item.highlight) : item.highlight}
          </span>
        )}

        <span className="text-slate-600 ml-2">|</span>
      </Link>
    ));

  return (
    <div className="bg-slate-900 text-white text-xs border-b border-slate-800 relative z-50 overflow-hidden select-none">
      <div className="flex items-center">
        {/* Fixed Tag on Left */}
        <div className="shrink-0 bg-accent-600 text-white font-extrabold text-[10px] sm:text-[11px] uppercase tracking-wider px-3 sm:px-4 py-2 flex items-center gap-1.5 z-20 shadow-md">
          <span className="w-2 h-2 rounded-full bg-white animate-ping" />
          <Flame className="w-3.5 h-3.5 text-amber-300" />
          <span className="hidden sm:inline">{isHi ? 'बिहार में लाइव लोन ऑफर:' : 'LIVE LOAN OFFERS IN BIHAR:'}</span>
          <span className="sm:hidden">{isHi ? 'ऑफर:' : 'OFFERS:'}</span>
        </div>

        {/* Endless Moving Strip */}
        <div className="flex-1 overflow-hidden relative">
          {/* Subtle gradient edges */}
          <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-slate-900 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-slate-900 to-transparent z-10 pointer-events-none" />

          <div className="animate-ticker py-2 items-center">
            {renderItems('a')}
            {renderItems('b')}
          </div>
        </div>

        {/* Quick CTA on Desktop Right */}
        <div className="hidden xl:flex items-center shrink-0 pr-4 pl-2 z-20 bg-slate-900 border-l border-slate-800">
          <Link
            href="/apply"
            className="text-[11px] font-bold text-accent-400 hover:text-accent-300 flex items-center gap-1 transition-colors"
          >
            <span>{isHi ? 'दरें जांचें' : 'Check Rates'}</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
