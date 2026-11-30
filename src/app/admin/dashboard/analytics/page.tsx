'use client';

import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  PieChart, 
  Globe, 
  MapPin, 
  Banknote, 
  Layers, 
  Users2,
  Calendar
} from 'lucide-react';

export default function AnalyticsPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/analytics')
      .then(res => res.json())
      .then(json => {
        if (json.metrics) setData(json);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return <div className="text-center py-20 text-slate-400">Computing Lead Attribution & Funnel Analytics...</div>;
  }

  const { metrics, byProduct, bySource, byDistrict, pipelineFunnel } = data;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-black text-brand-900 tracking-tight">Lead Source & Pipeline Analytics</h2>
        <p className="text-xs text-slate-500 mt-1">
          Detailed attribution tracking, conversion funnel velocity, and district demand metrics across Bihar.
        </p>
      </div>

      {/* Primary Funnel Cards */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <span className="text-xs font-bold text-accent-700 uppercase tracking-wider block">End-to-End Funnel</span>
            <h3 className="text-lg font-bold text-brand-900 mt-0.5">MSME Lead Conversion Stages</h3>
          </div>
          <span className="text-xs font-semibold text-slate-400">Total Leads: {metrics.totalLeads}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
          {pipelineFunnel.map((stage: any, idx: number) => {
            const percent = metrics.totalLeads > 0 ? Math.round((stage.count / metrics.totalLeads) * 100) : 0;
            return (
              <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-3">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Stage {idx + 1}
                </span>
                <div>
                  <span className="text-2xl font-extrabold text-brand-900 block">{stage.count}</span>
                  <span className="text-xs font-semibold text-slate-700">{stage.stage}</span>
                </div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                  <div style={{ width: `${percent}%` }} className="bg-accent-600 h-full" />
                </div>
                <span className="text-[10px] text-slate-400 font-medium">{percent}% Conversion</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Grid: By Source & By Product */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Attribution by Source */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-base font-bold text-brand-900 flex items-center gap-2">
              <Globe className="w-4 h-4 text-accent-600" />
              <span>Inbound Source Attribution</span>
            </h3>
            <span className="text-xs text-slate-400 font-medium">UTM & Channel Tracking</span>
          </div>

          <div className="space-y-4">
            {Object.entries(bySource).map(([src, count]: any) => {
              const p = metrics.totalLeads > 0 ? Math.round((count / metrics.totalLeads) * 100) : 0;
              return (
                <div key={src} className="space-y-1.5 text-xs">
                  <div className="flex justify-between font-semibold text-slate-700">
                    <span className="capitalize">{src.replace(/_/g, ' ')}</span>
                    <span className="text-brand-900 font-bold">{count} inquiries ({p}%)</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div style={{ width: `${p}%` }} className="bg-brand-900 h-full transition-all duration-300" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Breakdown by Loan Product */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-base font-bold text-brand-900 flex items-center gap-2">
              <PieChart className="w-4 h-4 text-accent-600" />
              <span>Financing Demand by Product</span>
            </h3>
            <span className="text-xs text-slate-400 font-medium">₹{metrics.totalDemandLakhs}L Total Volume</span>
          </div>

          <div className="space-y-4">
            {Object.entries(byProduct).map(([prod, count]: any) => {
              const p = metrics.totalLeads > 0 ? Math.round((count / metrics.totalLeads) * 100) : 0;
              return (
                <div key={prod} className="space-y-1.5 text-xs">
                  <div className="flex justify-between font-semibold text-slate-700">
                    <span className="capitalize">{prod.replace(/_/g, ' ')}</span>
                    <span className="text-accent-700 font-bold">{count} leads ({p}%)</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div style={{ width: `${p}%` }} className="bg-accent-600 h-full transition-all duration-300" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* District Volume in Bihar */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-brand-900 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-accent-600" />
              <span>Top District Hubs in Bihar</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Distribution of commercial inquiries across regional industrial corridors.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {Object.entries(byDistrict).map(([dist, count]: any) => (
            <div key={dist} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-1">
              <span className="text-xs font-bold text-brand-900 block truncate">{dist}</span>
              <span className="text-lg font-black text-accent-700 block">{count}</span>
              <span className="text-[10px] text-slate-400">Applications</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
