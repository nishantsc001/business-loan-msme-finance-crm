'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { TrendingUp, Sparkles, Building2, Flame, ArrowRight } from 'lucide-react';

interface TickerItem {
  id: string;
  type: 'news' | 'bank' | 'nbfc';
  badge: string;
  badgeColor?: string;
  title: string;
  rate?: string;
  highlight?: string;
  link?: string;
}

const TICKER_ITEMS: TickerItem[] = [
  {
    id: 'news-1',
    type: 'news',
    badge: 'BIHAR MSME ALERT',
    badgeColor: 'bg-red-500 text-white',
    title: 'CGTMSE Collateral-Free Loans Upto ₹1 Crore for Bihar Enterprises & Traders',
    highlight: 'Zero Property Mortgage',
  },
  {
    id: 'bank-sbi',
    type: 'bank',
    badge: 'SBI SME',
    title: 'State Bank of India MSME Loan',
    rate: 'Starting @ 9.25% p.a.*',
    highlight: 'Lowest PSU Rates',
  },
  {
    id: 'news-2',
    type: 'news',
    badge: 'AGRO SPECIAL',
    badgeColor: 'bg-emerald-500 text-white',
    title: 'Special Working Capital for Bihar Rice Mills, Dal Mills & Cold Storage',
    rate: 'From 9.40% p.a.*',
    highlight: 'Priority Sector Scheme',
  },
  {
    id: 'bank-bob',
    type: 'bank',
    badge: 'BANK OF BARODA',
    title: 'Baroda Yoddha & MSME Credit',
    rate: 'Starting @ 9.40% p.a.*',
    highlight: 'Quick In-Principle Sanction',
  },
  {
    id: 'bank-pnb',
    type: 'bank',
    badge: 'PNB',
    title: 'Punjab National Bank Vyapar Term Loan',
    rate: 'Starting @ 9.60% p.a.*',
    highlight: 'Working Capital Term Loan',
  },
  {
    id: 'bank-hdfc',
    type: 'bank',
    badge: 'HDFC BANK',
    title: 'HDFC Business Growth Credit',
    rate: 'Starting @ 10.75% p.a.*',
    highlight: 'Fast Turnaround 3-5 Days',
  },
  {
    id: 'bank-icici',
    type: 'bank',
    badge: 'ICICI BANK',
    title: 'ICICI Commercial Enterprise Facility',
    rate: 'Starting @ 11.00% p.a.*',
    highlight: 'High Quantum Overdraft',
  },
  {
    id: 'bank-axis',
    type: 'bank',
    badge: 'AXIS BANK',
    title: 'Axis Bank MSME Business Loan',
    rate: 'Starting @ 11.25% p.a.*',
    highlight: 'Digital File Approval',
  },
  {
    id: 'nbfc-tata',
    type: 'nbfc',
    badge: 'TATA CAPITAL',
    title: 'Tata Capital Working Capital Finance',
    rate: 'Starting @ 11.99% p.a.*',
    highlight: 'Collateral-Free Options',
  },
  {
    id: 'nbfc-bajaj',
    type: 'nbfc',
    badge: 'BAJAJ FINSERV',
    title: 'Bajaj Finserv Enterprise Loan',
    rate: 'Starting @ 12.50% p.a.*',
    highlight: 'Flexi Hybrid Term Limits',
  },
  {
    id: 'nbfc-abfl',
    type: 'nbfc',
    badge: 'ADITYA BIRLA',
    title: 'Aditya Birla Finance Business Credit',
    rate: 'Starting @ 12.00% p.a.*',
    highlight: 'Turnover-Based Sanction',
  },
  {
    id: 'nbfc-piramal',
    type: 'nbfc',
    badge: 'PIRAMAL FINANCE',
    title: 'Piramal Capital MSME Solutions',
    rate: 'Starting @ 11.75% p.a.*',
    highlight: 'Flexible 60M Tenure',
  },
  {
    id: 'nbfc-poonawalla',
    type: 'nbfc',
    badge: 'POONAWALLA',
    title: 'Poonawalla Fincorp Business Credit',
    rate: 'Starting @ 12.50% p.a.*',
    highlight: 'Minimal Paperwork',
  },
  {
    id: 'nbfc-hero',
    type: 'nbfc',
    badge: 'HERO FINCORP',
    title: 'Hero FinCorp Secured & Unsecured Loan',
    rate: 'Starting @ 13.00% p.a.*',
    highlight: 'Quick Doorstep Service',
  },
  {
    id: 'news-3',
    type: 'news',
    badge: 'DSA ADVISORY',
    badgeColor: 'bg-accent-500 text-white',
    title: 'Zero Upfront Login & Advisory Fees Across All 38 Bihar Districts',
    highlight: 'Transparent DSA Process',
  }
];

export function LiveRateTicker() {
  const pathname = usePathname();

  // Hide on admin routes
  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <div className="bg-slate-900 text-white text-xs border-b border-slate-800 relative z-50 overflow-hidden select-none">
      <div className="flex items-center">
        {/* Fixed Tag on Left */}
        <div className="shrink-0 bg-accent-600 text-white font-extrabold text-[10px] sm:text-[11px] uppercase tracking-wider px-3 sm:px-4 py-2 flex items-center gap-1.5 z-20 shadow-md">
          <span className="w-2 h-2 rounded-full bg-white animate-ping" />
          <Flame className="w-3.5 h-3.5 text-amber-300" />
          <span className="hidden sm:inline">LIVE LOAN OFFERS IN BIHAR:</span>
          <span className="sm:hidden">OFFERS:</span>
        </div>

        {/* Endless Moving Strip */}
        <div className="flex-1 overflow-hidden relative">
          {/* Subtle gradient edges */}
          <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-slate-900 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-slate-900 to-transparent z-10 pointer-events-none" />

          <div className="animate-ticker py-2 items-center">
            {/* First Set of Items */}
            {TICKER_ITEMS.map((item) => (
              <Link
                key={`a-${item.id}`}
                href="/apply"
                className="inline-flex items-center gap-2 px-4 hover:text-accent-400 transition-colors whitespace-nowrap group shrink-0"
              >
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.badgeColor || 'bg-slate-800 text-slate-200 border border-slate-700'}`}>
                  {item.badge}
                </span>

                <span className="text-slate-200 font-medium group-hover:text-white transition-colors">
                  {item.title}
                </span>

                {item.rate && (
                  <span className="font-extrabold text-accent-400 bg-accent-950/60 px-2 py-0.5 rounded border border-accent-800/40">
                    {item.rate}
                  </span>
                )}

                {item.highlight && (
                  <span className="text-[10px] text-amber-300/90 font-semibold bg-amber-950/40 px-1.5 py-0.5 rounded border border-amber-800/30">
                    {item.highlight}
                  </span>
                )}

                <span className="text-slate-600 ml-2">|</span>
              </Link>
            ))}

            {/* Second Set of Items for Seamless Endless Loop */}
            {TICKER_ITEMS.map((item) => (
              <Link
                key={`b-${item.id}`}
                href="/apply"
                className="inline-flex items-center gap-2 px-4 hover:text-accent-400 transition-colors whitespace-nowrap group shrink-0"
              >
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.badgeColor || 'bg-slate-800 text-slate-200 border border-slate-700'}`}>
                  {item.badge}
                </span>

                <span className="text-slate-200 font-medium group-hover:text-white transition-colors">
                  {item.title}
                </span>

                {item.rate && (
                  <span className="font-extrabold text-accent-400 bg-accent-950/60 px-2 py-0.5 rounded border border-accent-800/40">
                    {item.rate}
                  </span>
                )}

                {item.highlight && (
                  <span className="text-[10px] text-amber-300/90 font-semibold bg-amber-950/40 px-1.5 py-0.5 rounded border border-amber-800/30">
                    {item.highlight}
                  </span>
                )}

                <span className="text-slate-600 ml-2">|</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick CTA on Desktop Right */}
        <div className="hidden xl:flex items-center shrink-0 pr-4 pl-2 z-20 bg-slate-900 border-l border-slate-800">
          <Link
            href="/apply"
            className="text-[11px] font-bold text-accent-400 hover:text-accent-300 flex items-center gap-1 transition-colors"
          >
            <span>Check Rates</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
