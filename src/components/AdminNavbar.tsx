'use client';

import React from 'react';
import { Bell, ShieldCheck, MapPin, User } from 'lucide-react';
import { COMPANY_CONFIG } from '@/lib/config';

export function AdminNavbar({ title = "Dashboard" }: { title?: string }) {
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-bold text-brand-900 tracking-tight">{title}</h1>
        <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold border border-slate-200">
          <MapPin className="w-3 h-3 text-accent-600" /> Gaya Operations
        </span>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 text-xs text-slate-500 font-medium">
          <ShieldCheck className="w-4 h-4 text-accent-600" />
          <span>DSA Internal CRM • Authorized Personnel Only</span>
        </div>

        <div className="flex items-center gap-2 pl-4 border-l border-slate-200">
          <div className="w-8 h-8 rounded-full bg-brand-900 text-white flex items-center justify-center font-bold text-xs">
            A
          </div>
          <div className="text-left hidden sm:block">
            <span className="block text-xs font-bold text-slate-800 leading-none">Admin Officer</span>
            <span className="text-[10px] text-slate-400">Gaya HQ Lead Manager</span>
          </div>
        </div>
      </div>
    </header>
  );
}
