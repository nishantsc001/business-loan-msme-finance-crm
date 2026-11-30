'use client';

import React from 'react';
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
  ShieldAlert
} from 'lucide-react';
import { COMPANY_CONFIG } from '@/lib/config';

export function AdminSidebar() {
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

  return (
    <aside className="w-64 bg-brand-950 text-slate-300 flex flex-col justify-between shrink-0 min-h-screen border-r border-brand-900 select-none">
      <div>
        {/* Brand Header */}
        <div className="p-6 border-b border-brand-900">
          <Link href="/admin/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent-600 text-white flex items-center justify-center font-bold shadow-md shadow-accent-600/20">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-base font-bold text-white tracking-tight block">Pragati CRM</span>
              <span className="text-[10px] text-accent-400 font-semibold tracking-wider uppercase block">
                DSA Gaya Headquarters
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
  );
}
