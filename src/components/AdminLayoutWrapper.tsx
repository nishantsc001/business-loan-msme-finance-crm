'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users2, 
  CalendarCheck2, 
  Landmark, 
  FileText, 
  UserCheck, 
  BarChart3, 
  BookOpen, 
  Settings, 
  LogOut, 
  Building2, 
  ArrowUpRight,
  Menu,
  X,
  MapPin,
  ShieldCheck,
  User,
  ExternalLink
} from 'lucide-react';
import { COMPANY_CONFIG } from '@/lib/config';

export function AdminLayoutWrapper({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/auth', { method: 'DELETE' });
      router.push('/admin/login');
    } catch {
      router.push('/admin/login');
    }
  };

  const navItems = [
    { label: 'Overview', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Lead Management', href: '/admin/dashboard/leads', icon: Users2 },
    { label: 'Follow-ups', href: '/admin/dashboard/followups', icon: CalendarCheck2 },
    { label: 'Lending Partners', href: '/admin/dashboard/partners', icon: Landmark },
    { label: 'Document Checklist', href: '/admin/dashboard/documents', icon: FileText },
    { label: 'Employees & Roles', href: '/admin/dashboard/employees', icon: UserCheck },
    { label: 'Analytics & UTM', href: '/admin/dashboard/analytics', icon: BarChart3 },
    { label: 'Blog & CMS', href: '/admin/dashboard/blog', icon: BookOpen },
    { label: 'Settings & Integrations', href: '/admin/dashboard/settings', icon: Settings },
  ];

  // Helper to get active page title
  const currentNav = navItems.find(n => n.href === pathname);
  const pageTitle = currentNav ? currentNav.label : 'CRM Dashboard';

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row font-sans">
      {/* 1. DESKTOP SIDEBAR (Visible only on md and up) */}
      <aside className="hidden md:flex flex-col justify-between w-64 bg-brand-950 text-slate-300 min-h-screen shrink-0 border-r border-brand-900 sticky top-0 h-screen select-none overflow-y-auto">
        <div>
          {/* Brand Header */}
          <div className="p-6 border-b border-brand-900">
            <Link href="/admin/dashboard" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent-600 text-white flex items-center justify-center font-bold shadow-md shadow-accent-600/20">
                <Building2 className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-base font-bold text-white tracking-tight block truncate">Pragati CRM</span>
                <span className="text-[10px] text-accent-400 font-semibold tracking-wider uppercase block truncate">
                  Pan-Bihar Finance DSA
                </span>
              </div>
            </Link>
          </div>

          {/* Navigation Items */}
          <nav className="p-4 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-accent-600 text-white shadow-md shadow-accent-600/20'
                      : 'text-slate-300 hover:bg-brand-900 hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="p-4 border-t border-brand-900 space-y-3">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-3 py-2 rounded-xl bg-brand-900/60 hover:bg-brand-900 text-slate-300 hover:text-white text-xs font-semibold transition-colors"
          >
            <span>View Public Website</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
          </Link>

          <button
            onClick={handleLogout}
            type="button"
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-red-400 hover:bg-red-950/40 hover:text-red-300 text-xs font-semibold transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* 2. MOBILE DRAWER OVERLAY (Rendered only on < md when open) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Slide-out Drawer */}
          <div className="relative w-4/5 max-w-xs bg-brand-950 text-slate-300 flex flex-col justify-between h-full z-10 shadow-2xl p-4 overflow-y-auto animate-in slide-in-from-left duration-200">
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-4 border-b border-brand-900">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-accent-600 text-white flex items-center justify-center font-bold">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-base font-bold text-white block leading-tight">Pragati CRM</span>
                    <span className="text-[10px] text-accent-400 font-semibold uppercase">Pan-Bihar Operations</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-brand-900 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Links */}
              <nav className="py-4 space-y-1.5">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-accent-600 text-white shadow-md'
                          : 'text-slate-300 hover:bg-brand-900 hover:text-white'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Drawer Footer */}
            <div className="pt-4 border-t border-brand-900 space-y-2">
              <Link
                href="/"
                target="_blank"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3 py-2 rounded-xl bg-brand-900/60 text-slate-300 text-xs font-semibold"
              >
                <span>View Public Website</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </Link>
              <button
                onClick={handleLogout}
                type="button"
                className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-red-400 hover:bg-red-950/40 text-xs font-semibold"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto pb-16 md:pb-0">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 shadow-sm">
          <div className="flex items-center gap-3">
            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Open CRM menu"
            >
              <Menu className="w-5 h-5 text-brand-900" />
            </button>

            <div>
              <h1 className="text-base sm:text-lg font-bold text-brand-900 tracking-tight flex items-center gap-2">
                <span>{pageTitle}</span>
              </h1>
            </div>

            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold border border-slate-200">
              <MapPin className="w-3 h-3 text-accent-600" /> Pan-Bihar Operations
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 text-xs text-slate-500 font-medium">
              <ShieldCheck className="w-4 h-4 text-accent-600" />
              <span>DSA Internal CRM • Authorized Personnel</span>
            </div>

            <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-brand-900 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                GJ
              </div>
              <div className="text-left hidden sm:block">
                <span className="block text-xs font-bold text-slate-800 leading-none">Gopikant Jha</span>
                <span className="text-[10px] text-slate-400">Principal Director & Super Admin</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="p-3.5 sm:p-6 lg:p-8 flex-1 max-w-full">
          {children}
        </main>
      </div>

      {/* 4. MOBILE BOTTOM TAB BAR (Quick Access for Phones) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 px-2 py-1.5 flex items-center justify-around shadow-lg">
        <Link
          href="/admin/dashboard"
          className={`flex flex-col items-center gap-0.5 p-1 rounded-lg text-[10px] font-medium transition-colors ${
            pathname === '/admin/dashboard' ? 'text-accent-700 font-bold' : 'text-slate-500'
          }`}
        >
          <LayoutDashboard className="w-4 h-4" />
          <span>Overview</span>
        </Link>

        <Link
          href="/admin/dashboard/leads"
          className={`flex flex-col items-center gap-0.5 p-1 rounded-lg text-[10px] font-medium transition-colors ${
            pathname === '/admin/dashboard/leads' ? 'text-accent-700 font-bold' : 'text-slate-500'
          }`}
        >
          <Users2 className="w-4 h-4" />
          <span>Leads</span>
        </Link>

        <Link
          href="/admin/dashboard/followups"
          className={`flex flex-col items-center gap-0.5 p-1 rounded-lg text-[10px] font-medium transition-colors ${
            pathname === '/admin/dashboard/followups' ? 'text-accent-700 font-bold' : 'text-slate-500'
          }`}
        >
          <CalendarCheck2 className="w-4 h-4" />
          <span>Follow-ups</span>
        </Link>

        <Link
          href="/admin/dashboard/partners"
          className={`flex flex-col items-center gap-0.5 p-1 rounded-lg text-[10px] font-medium transition-colors ${
            pathname === '/admin/dashboard/partners' ? 'text-accent-700 font-bold' : 'text-slate-500'
          }`}
        >
          <Landmark className="w-4 h-4" />
          <span>Lenders</span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="flex flex-col items-center gap-0.5 p-1 rounded-lg text-[10px] font-medium text-slate-500"
        >
          <Menu className="w-4 h-4" />
          <span>Menu</span>
        </button>
      </nav>
    </div>
  );
}
