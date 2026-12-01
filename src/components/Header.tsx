'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Building2, 
  Menu, 
  X, 
  Phone, 
  ArrowRight, 
  Calculator, 
  ShieldCheck, 
  FileText, 
  HelpCircle,
  MapPin,
  ExternalLink
} from 'lucide-react';
import { COMPANY_CONFIG } from '@/lib/config';
import { TrustBadge } from './TrustBadge';
import { LiveRateTicker } from './LiveRateTicker';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Hide public header on /admin routes
  if (pathname.startsWith('/admin')) {
    return null;
  }

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Business Loans', href: '/business-loan' },
    { label: 'Unsecured Loan', href: '/unsecured-business-loan' },
    { label: 'Secured Loan', href: '/secured-business-loan' },
    { label: 'MSME Finance', href: '/msme-loan' },
    { label: 'Loan Against Property', href: '/loan-against-property' },
    { label: 'EMI Calculator', href: '/emi-calculator' },
    { label: 'About Us', href: '/about-us' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <LiveRateTicker />
      <TrustBadge variant="banner" />
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo & Brand Identity */}
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0 pr-2">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-brand-900 text-white flex items-center justify-center shrink-0 shadow-md shadow-brand-900/20 group-hover:bg-brand-800 transition-colors">
                <Building2 className="w-5 h-5 sm:w-6 sm:h-6 text-accent-400" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-sm sm:text-xl font-bold tracking-tight text-brand-900 group-hover:text-brand-800 transition-colors truncate">
                  {COMPANY_CONFIG.name}
                </span>
                <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 uppercase tracking-wider flex items-center gap-1 truncate">
                  <MapPin className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-accent-600 shrink-0" />
                  <span className="truncate">Pan-Bihar Business Finance Facilitator (DSA)</span>
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              <Link 
                href="/" 
                className={`text-sm font-semibold transition-colors ${pathname === '/' ? 'text-accent-600' : 'text-slate-700 hover:text-brand-900'}`}
              >
                Home
              </Link>
              
              <div className="relative group">
                <button className="flex items-center gap-1 text-sm font-semibold text-slate-700 group-hover:text-brand-900 py-2">
                  <span>Loan Products</span>
                  <svg className="w-4 h-4 transition-transform group-hover:rotate-180 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className="absolute top-full left-0 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200">
                  <Link 
                    href="/business-loan" 
                    className="flex flex-col p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-sm font-semibold text-brand-900">All Business Loans</span>
                    <span className="text-xs text-slate-500">Overview of ₹10L - ₹1 Crore enterprise funding</span>
                  </Link>
                  <Link 
                    href="/unsecured-business-loan" 
                    className="flex flex-col p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-sm font-semibold text-brand-900">Unsecured Business Loan</span>
                    <span className="text-xs text-slate-500">No property collateral required for traders & retailers</span>
                  </Link>
                  <Link 
                    href="/secured-business-loan" 
                    className="flex flex-col p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-sm font-semibold text-brand-900">Secured Business Loan</span>
                    <span className="text-xs text-slate-500">Low interest funding for mills & manufacturers</span>
                  </Link>
                  <Link 
                    href="/msme-loan" 
                    className="flex flex-col p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-sm font-semibold text-brand-900">MSME Finance</span>
                    <span className="text-xs text-slate-500">Udyam-registered enterprises & priority sector</span>
                  </Link>
                  <Link 
                    href="/loan-against-property" 
                    className="flex flex-col p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-sm font-semibold text-brand-900">Loan Against Property (LAP)</span>
                    <span className="text-xs text-slate-500">Tenures up to 10 years with lowest monthly EMIs</span>
                  </Link>
                </div>
              </div>

              <Link 
                href="/emi-calculator" 
                className={`text-sm font-semibold transition-colors flex items-center gap-1.5 ${pathname === '/emi-calculator' ? 'text-accent-600' : 'text-slate-700 hover:text-brand-900'}`}
              >
                <Calculator className="w-4 h-4 text-accent-600" /> EMI Calculator
              </Link>

              <Link 
                href="/about-us" 
                className={`text-sm font-semibold transition-colors ${pathname === '/about-us' ? 'text-accent-600' : 'text-slate-700 hover:text-brand-900'}`}
              >
                About Us
              </Link>

              <Link 
                href="/blog" 
                className={`text-sm font-semibold transition-colors ${pathname.startsWith('/blog') ? 'text-accent-600' : 'text-slate-700 hover:text-brand-900'}`}
              >
                Resources
              </Link>

              <Link 
                href="/contact" 
                className={`text-sm font-semibold transition-colors ${pathname === '/contact' ? 'text-accent-600' : 'text-slate-700 hover:text-brand-900'}`}
              >
                Contact
              </Link>
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-4">
              <a 
                href={`tel:${COMPANY_CONFIG.contact.phone.replace(/\s+/g, '')}`} 
                className="flex items-center gap-2 text-xs font-semibold text-brand-900 hover:text-accent-600 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-accent-600">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-500 font-normal">Direct Advisory</span>
                  <span>{COMPANY_CONFIG.contact.phone}</span>
                </div>
              </a>

              <Link
                href="/apply"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-accent-600 hover:bg-accent-700 text-white font-semibold text-sm shadow-md shadow-accent-600/20 transition-all hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Apply for Loan</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile Actions Header */}
            <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden shrink-0">
              <Link
                href="/apply"
                className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-lg bg-accent-600 text-white font-semibold text-xs shadow-sm hover:bg-accent-700 active:scale-95 transition-all flex items-center gap-1"
              >
                <span>Apply</span>
                <span className="hidden sm:inline">Now</span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 active:bg-slate-200 transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6 text-brand-900" /> : <Menu className="w-6 h-6 text-brand-900" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-4 shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto animate-in slide-in-from-top duration-200">
            <div className="grid grid-cols-1 gap-1 divide-y divide-slate-100">
              <Link 
                href="/" 
                onClick={() => setMobileMenuOpen(false)}
                className={`py-3 text-sm font-semibold ${pathname === '/' ? 'text-accent-600 font-bold' : 'text-brand-900'}`}
              >
                Home
              </Link>
              <div className="pt-3 pb-2">
                <span className="text-xs font-bold text-accent-700 uppercase tracking-wider block mb-2">Loan Products (₹10L - ₹1 Crore)</span>
                <div className="pl-3 space-y-2.5 border-l-2 border-accent-100">
                  <Link 
                    href="/business-loan" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-sm text-slate-700 hover:text-accent-600 font-medium py-0.5"
                  >
                    Business Loans Overview
                  </Link>
                  <Link 
                    href="/unsecured-business-loan" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-sm text-slate-700 hover:text-accent-600 font-medium py-0.5"
                  >
                    Unsecured Business Loan (No Collateral)
                  </Link>
                  <Link 
                    href="/secured-business-loan" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-sm text-slate-700 hover:text-accent-600 font-medium py-0.5"
                  >
                    Secured Business Loan
                  </Link>
                  <Link 
                    href="/msme-loan" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-sm text-slate-700 hover:text-accent-600 font-medium py-0.5"
                  >
                    MSME Finance & Udyam
                  </Link>
                  <Link 
                    href="/loan-against-property" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-sm text-slate-700 hover:text-accent-600 font-medium py-0.5"
                  >
                    Loan Against Property (LAP)
                  </Link>
                </div>
              </div>
              <Link 
                href="/emi-calculator" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-sm font-semibold text-brand-900 flex items-center justify-between"
              >
                <span>Business Loan EMI Calculator</span>
                <Calculator className="w-4 h-4 text-accent-600" />
              </Link>
              <Link 
                href="/about-us" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-sm font-semibold text-brand-900"
              >
                About Our Pan-Bihar Operations
              </Link>
              <Link 
                href="/blog" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-sm font-semibold text-brand-900"
              >
                MSME Business Finance Resources
              </Link>
              <Link 
                href="/contact" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-sm font-semibold text-brand-900"
              >
                Contact & Advisory Support
              </Link>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
              <a
                href={`tel:${COMPANY_CONFIG.contact.phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-200 text-sm font-semibold text-slate-800 bg-slate-50 hover:bg-slate-100 transition-colors"
              >
                <Phone className="w-4 h-4 text-accent-600" /> Call {COMPANY_CONFIG.contact.phone}
              </a>
              <a
                href={`https://wa.me/${COMPANY_CONFIG.contact.mobileWhatsApp.replace(/\D/g, '')}?text=${encodeURIComponent('Hello Gopikant ji, I would like to enquire about a business loan for my firm in Bihar.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 text-white font-semibold text-sm shadow-sm hover:bg-emerald-700 transition-colors"
              >
                <span>Chat on WhatsApp</span>
              </a>
              <Link
                href="/apply"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 py-3.5 rounded-xl bg-brand-900 text-white font-semibold text-sm shadow-md hover:bg-brand-800 transition-colors"
              >
                <span>Start Business Loan Enquiry</span>
                <ArrowRight className="w-4 h-4 text-accent-400" />
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
