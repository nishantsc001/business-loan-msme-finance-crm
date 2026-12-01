'use client';

import React, { useState, useEffect } from 'react';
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
  ExternalLink,
  ChevronRight,
  Sparkles,
  Lock,
  MessageSquare,
  Languages
} from 'lucide-react';
import { COMPANY_CONFIG } from '@/lib/config';
import { TrustBadge } from './TrustBadge';
import { LiveRateTicker } from './LiveRateTicker';
import { useLanguage } from './LanguageContext';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { lang, setLang, toggleLang, isHi } = useLanguage();

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Hide public header on /admin routes
  if (pathname.startsWith('/admin')) {
    return null;
  }

  const loanProducts = [
    {
      title: isHi ? 'अनसिक्योर्ड बिज़नेस लोन' : 'Unsecured Business Loan',
      badge: isHi ? 'बिना गारंटी' : 'Zero Collateral',
      desc: isHi ? 'प्रॉपर्टी गिरवी रखे बिना तेज़ वर्किंग कैपिटल' : 'Fast working capital without property collateral',
      href: '/unsecured-business-loan',
      limit: '₹10L - ₹50L'
    },
    {
      title: isHi ? 'सिक्योर्ड बिज़नेस लोन' : 'Secured Business Loan',
      badge: isHi ? 'कम ब्याज' : 'Low ROI',
      desc: isHi ? 'मिल और मैन्युफैक्चरिंग के लिए एसेट-आधारित फंडिंग' : 'Asset-backed funding for mills & manufacturers',
      href: '/secured-business-loan',
      limit: isHi ? '₹15L - ₹1 Cr' : '₹15L - ₹1 Cr'
    },
    {
      title: isHi ? 'MSME बिज़नेस फाइनेंस' : 'MSME Business Finance',
      badge: isHi ? 'प्राथमिकता क्षेत्र' : 'Priority Sector',
      desc: isHi ? 'उद्यम-पंजीकृत छोटे व मध्यम व्यापारियों के लिए' : 'Udyam-aligned credit for small & medium firms',
      href: '/msme-loan',
      limit: isHi ? '₹10L - ₹1 Cr' : '₹10L - ₹1 Cr'
    },
    {
      title: isHi ? 'लोन अगेंस्ट प्रॉपर्टी (LAP)' : 'Loan Against Property (LAP)',
      badge: isHi ? 'लंबी अवधि' : 'Long Tenure',
      desc: isHi ? 'रेजिडेंशियल या कमर्शियल प्रॉपर्टी पर सबसे कम EMI' : 'Lowest EMIs against residential or commercial units',
      href: '/loan-against-property',
      limit: isHi ? '₹15L - ₹1 Cr' : '₹15L - ₹1 Cr'
    },
  ];

  return (
    <>
      <LiveRateTicker />
      <TrustBadge variant="banner" />
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-2">
            {/* Logo & Brand Identity */}
            <Link href="/" className="flex items-center gap-2 sm:gap-3 group min-w-0 pr-1">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-brand-900 text-white flex items-center justify-center shrink-0 shadow-md shadow-brand-900/20 group-hover:bg-brand-800 transition-colors">
                <Building2 className="w-5 h-5 sm:w-6 sm:h-6 text-accent-400" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-sm sm:text-xl font-bold tracking-tight text-brand-900 group-hover:text-brand-800 transition-colors truncate">
                  {isHi ? 'प्रगति बिज़नेस फाइनेंस' : COMPANY_CONFIG.name}
                </span>
                <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 uppercase tracking-wider flex items-center gap-1 truncate">
                  <MapPin className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-accent-600 shrink-0" />
                  <span className="truncate">
                    {isHi ? 'पैन-बिहार बिज़नेस फाइनेंस सुविधा (DSA)' : 'Pan-Bihar Business Finance Facilitator (DSA)'}
                  </span>
                </span>
              </div>
            </Link>

            {/* Quick Links on Desktop for Instant Access */}
            <div className="hidden lg:flex items-center gap-6">
              <Link
                href="/business-loan"
                className={`text-xs font-semibold uppercase tracking-wider transition-colors ${pathname === '/business-loan' ? 'text-accent-600 font-bold' : 'text-slate-600 hover:text-brand-900'}`}
              >
                {isHi ? 'लोन उत्पाद' : 'Products'}
              </Link>
              <Link
                href="/emi-calculator"
                className={`text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1 ${pathname === '/emi-calculator' ? 'text-accent-600 font-bold' : 'text-slate-600 hover:text-brand-900'}`}
              >
                <Calculator className="w-3.5 h-3.5 text-accent-600" />
                <span>{isHi ? 'EMI कैलकुलेटर' : 'Calculator'}</span>
              </Link>
              <Link
                href="/about-us"
                className={`text-xs font-semibold uppercase tracking-wider transition-colors ${pathname === '/about-us' ? 'text-accent-600 font-bold' : 'text-slate-600 hover:text-brand-900'}`}
              >
                {isHi ? 'हमारे बारे में' : 'About'}
              </Link>
              <Link
                href="/contact"
                className={`text-xs font-semibold uppercase tracking-wider transition-colors ${pathname === '/contact' ? 'text-accent-600 font-bold' : 'text-slate-600 hover:text-brand-900'}`}
              >
                {isHi ? 'संपर्क' : 'Contact'}
              </Link>
            </div>

            {/* Action Group with Language Toggle, Apply CTA & Clean Menu Button */}
            <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
              {/* Direct Phone Call Button (Desktop) */}
              <a 
                href={`tel:${COMPANY_CONFIG.contact.phone.replace(/\s+/g, '')}`} 
                className="hidden xl:flex items-center gap-2 text-xs font-semibold text-brand-900 hover:text-accent-600 transition-colors py-1.5 px-2.5 rounded-xl hover:bg-slate-50"
              >
                <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-accent-600">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="block text-[9px] text-slate-400 font-normal leading-tight">
                    {isHi ? 'सीधी सलाह' : 'Advisory'}
                  </span>
                  <span className="leading-tight">{COMPANY_CONFIG.contact.phone}</span>
                </div>
              </a>

              {/* Language Switcher Pill (Visible on ALL devices) */}
              <button
                type="button"
                onClick={toggleLang}
                className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-2 sm:py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-brand-900 font-bold text-[11px] sm:text-xs transition-all active:scale-95 shrink-0"
                title={isHi ? 'Switch to English' : 'हिन्दी में देखें'}
                aria-label="Toggle language between English and Hindi"
              >
                <Languages className="w-3.5 h-3.5 text-accent-600 shrink-0" />
                <span>{isHi ? 'EN' : 'हिन्दी'}</span>
              </button>

              {/* Primary Apply Button */}
              <Link
                href="/apply"
                className="inline-flex items-center justify-center gap-1 px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-accent-600 hover:bg-accent-700 text-white font-semibold text-xs sm:text-sm shadow-md shadow-accent-600/20 transition-all hover:shadow-lg active:scale-95"
              >
                <span className="sm:hidden">{isHi ? 'आवेदन' : 'Apply'}</span>
                <span className="hidden sm:inline">{isHi ? 'लोन आवेदन करें' : 'Apply for Loan'}</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </Link>

              {/* Clean Menu Toggle Button (Visible on ALL devices) */}
              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 sm:py-2.5 rounded-xl border font-bold text-xs transition-all shadow-sm active:scale-95 ${
                  menuOpen 
                    ? 'bg-brand-900 text-white border-brand-900 ring-2 ring-brand-900/20' 
                    : 'bg-white hover:bg-slate-50 text-brand-900 border-slate-200 hover:border-slate-300'
                }`}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X className="w-4 h-4 text-accent-400" /> : <Menu className="w-4 h-4 text-accent-600" />}
                <span className="tracking-wide hidden xs:inline sm:inline">
                  {menuOpen ? (isHi ? 'बंद करें' : 'Close') : (isHi ? 'मेनू' : 'Menu')}
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Unified Slide-Out Mega Navigation Drawer (Rendered OUTSIDE header so backdrop-blur doesn't trap fixed positioning) */}
      {menuOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-brand-950/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMenuOpen(false)}
          />

          {/* Slide-out Drawer Panel */}
          <div className="relative w-full max-w-md bg-white h-full z-10 shadow-2xl flex flex-col justify-between overflow-y-auto border-l border-slate-200">
              <div className="p-6 space-y-5">
                {/* Drawer Top Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-brand-900 text-white flex items-center justify-center font-bold">
                      <Building2 className="w-5 h-5 text-accent-400" />
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-900 text-sm leading-tight">
                        {isHi ? 'प्रगति बिज़नेस फाइनेंस' : COMPANY_CONFIG.name}
                      </h3>
                      <p className="text-[10px] text-accent-700 font-semibold uppercase tracking-wider">
                        {isHi ? 'पैन-बिहार लोन DSA' : 'Pan-Bihar Loan DSA'}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Language Selector Bar inside Menu */}
                <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-xs font-bold text-brand-900 flex items-center gap-2">
                    <Languages className="w-4 h-4 text-accent-600" />
                    <span>{isHi ? 'भाषा चुनें (Language)' : 'Choose Language'}</span>
                  </span>
                  <div className="flex rounded-xl bg-white p-1 border border-slate-200 shadow-sm">
                    <button
                      type="button"
                      onClick={() => setLang('en')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${!isHi ? 'bg-brand-900 text-white' : 'text-slate-600 hover:bg-slate-50'}`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => setLang('hi')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${isHi ? 'bg-accent-600 text-white' : 'text-slate-600 hover:bg-slate-50'}`}
                    >
                      हिन्दी
                    </button>
                  </div>
                </div>

                {/* Section 1: Loan Products */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-accent-700 bg-accent-50 px-2.5 py-0.5 rounded-full">
                      {isHi ? 'लोन उत्पाद (₹10 लाख - ₹1 करोड़)' : 'Commercial Loan Products (₹10L - ₹1 Cr)'}
                    </span>
                    <Link
                      href="/business-loan"
                      onClick={() => setMenuOpen(false)}
                      className="text-xs font-semibold text-brand-900 hover:text-accent-600"
                    >
                      {isHi ? 'सभी देखें →' : 'View All →'}
                    </Link>
                  </div>

                  <div className="space-y-2">
                    {loanProducts.map((p) => (
                      <Link
                        key={p.href}
                        href={p.href}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-start justify-between p-3 rounded-2xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50/80 transition-all"
                      >
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="text-sm font-bold text-brand-900 group-hover:text-accent-700 transition-colors">
                              {p.title}
                            </h4>
                            <span className="text-[10px] font-semibold text-accent-700 bg-accent-50 px-2 py-0.5 rounded-full">
                              {p.badge}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5">{p.desc}</p>
                        </div>
                        <span className="text-xs font-extrabold text-brand-900 shrink-0 ml-2">
                          {p.limit}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Section 2: Quick Tools & Resources */}
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
                    {isHi ? 'अन्य उपयोगी लिंक' : 'Essential Resources'}
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                    <Link
                      href="/emi-calculator"
                      onClick={() => setMenuOpen(false)}
                      className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 flex items-center gap-2 transition-colors border border-slate-100"
                    >
                      <Calculator className="w-4 h-4 text-accent-600" />
                      <span>{isHi ? 'EMI कैलकुलेटर' : 'EMI Calculator'}</span>
                    </Link>

                    <Link
                      href="/about-us"
                      onClick={() => setMenuOpen(false)}
                      className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 flex items-center gap-2 transition-colors border border-slate-100"
                    >
                      <ShieldCheck className="w-4 h-4 text-accent-600" />
                      <span>{isHi ? 'हमारे बारे में' : 'About Us'}</span>
                    </Link>

                    <Link
                      href="/blog"
                      onClick={() => setMenuOpen(false)}
                      className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 flex items-center gap-2 transition-colors border border-slate-100"
                    >
                      <FileText className="w-4 h-4 text-accent-600" />
                      <span>{isHi ? 'गाइड्स और ब्लॉग' : 'Finance Guides'}</span>
                    </Link>

                    <Link
                      href="/contact"
                      onClick={() => setMenuOpen(false)}
                      className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 flex items-center gap-2 transition-colors border border-slate-100"
                    >
                      <Phone className="w-4 h-4 text-accent-600" />
                      <span>{isHi ? 'संपर्क करें' : 'Contact Team'}</span>
                    </Link>
                  </div>
                </div>

                {/* Section 3: Advisory Officer Card */}
                <div className="p-4 rounded-2xl bg-brand-950 text-white space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-accent-400 tracking-wider block">
                        {isHi ? 'सीधी सलाह' : 'Direct Advisory'}
                      </span>
                      <p className="font-bold text-sm text-white">
                        {isHi ? 'गोपीकांत झा (Gopikant Jha)' : 'Gopikant Jha'}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {isHi ? 'प्रमुख निदेशक एवं फाइनेंस सलाहकार' : 'Principal Director & Lead Consultant'}
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-accent-600 text-white flex items-center justify-center font-bold text-sm">
                      GJ
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-brand-800 text-xs">
                    <a
                      href={`tel:${COMPANY_CONFIG.contact.phone.replace(/\s+/g, '')}`}
                      className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-accent-400" />
                      <span>{isHi ? 'कॉल करें' : 'Call Now'}</span>
                    </a>
                    <a
                      href={`https://wa.me/${COMPANY_CONFIG.contact.mobileWhatsApp.replace(/\D/g, '')}?text=${encodeURIComponent('Hello Gopikant ji, I would like to enquire about business loan facilities in Bihar.')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{isHi ? 'व्हाट्सएप' : 'WhatsApp'}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Drawer Bottom Action & Legal Links */}
              <div className="p-6 bg-slate-50 border-t border-slate-100 space-y-3">
                <Link
                  href="/apply"
                  onClick={() => setMenuOpen(false)}
                  className="w-full py-3.5 rounded-xl bg-accent-600 hover:bg-accent-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-accent-600/20 transition-all active:scale-95"
                >
                  <span>{isHi ? 'बिज़नेस लोन आवेदन शुरू करें' : 'Start Business Loan Application'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-200">
                  <div className="flex items-center gap-3">
                    <Link href="/privacy-policy" onClick={() => setMenuOpen(false)} className="hover:text-slate-600">{isHi ? 'गोपनीयता' : 'Privacy'}</Link>
                    <span>•</span>
                    <Link href="/terms-and-conditions" onClick={() => setMenuOpen(false)} className="hover:text-slate-600">{isHi ? 'नियम व शर्तें' : 'Terms'}</Link>
                    <span>•</span>
                    <Link href="/disclaimer" onClick={() => setMenuOpen(false)} className="hover:text-slate-600">{isHi ? 'अस्वीकरण' : 'DSA Notice'}</Link>
                  </div>
                  <Link href="/admin/login" onClick={() => setMenuOpen(false)} className="hover:text-brand-900 flex items-center gap-1">
                    <Lock className="w-3 h-3" /> {isHi ? 'स्टाफ' : 'Staff'}
                  </Link>
                </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
