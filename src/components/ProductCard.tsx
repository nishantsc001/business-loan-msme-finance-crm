import React from 'react';
import Link from 'next/link';
import { Check, ArrowRight, ShieldCheck, Banknote } from 'lucide-react';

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
  popular?: boolean;
}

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
  popular = false
}: ProductCardProps) {
  return (
    <div className={`relative flex flex-col bg-white rounded-3xl p-7 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border ${popular ? 'border-accent-500 shadow-lg shadow-accent-500/5 ring-1 ring-accent-500/20' : 'border-slate-200 shadow-sm'}`}>
      {popular && (
        <div className="absolute -top-3.5 left-8 bg-accent-600 text-white text-[11px] font-bold tracking-wider uppercase px-3.5 py-1 rounded-full shadow-sm">
          Most In-Demand in Bihar
        </div>
      )}

      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <span className="inline-block text-xs font-semibold text-accent-700 bg-accent-50 px-2.5 py-1 rounded-lg mb-2">
            {badge}
          </span>
          <h3 className="text-xl font-bold text-brand-900 tracking-tight">{title}</h3>
        </div>
      </div>

      <p className="text-sm text-slate-600 leading-relaxed mb-6 min-h-[42px]">
        {shortDescription}
      </p>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 gap-3 p-3.5 bg-slate-50 rounded-2xl mb-6 text-xs border border-slate-100">
        <div>
          <span className="block text-slate-400 font-medium text-[11px]">Loan Range</span>
          <span className="font-bold text-brand-900 text-sm">{minAmount} - {maxAmount}</span>
        </div>
        <div>
          <span className="block text-slate-400 font-medium text-[11px]">Repayment Tenure</span>
          <span className="font-bold text-brand-900 text-sm">{tenure}</span>
        </div>
        <div>
          <span className="block text-slate-400 font-medium text-[11px]">Indicative Rates</span>
          <span className="font-bold text-accent-600 text-sm">{roi}</span>
        </div>
        <div>
          <span className="block text-slate-400 font-medium text-[11px]">Lenders</span>
          <span className="font-bold text-slate-700 text-sm">Banks & NBFCs</span>
        </div>
      </div>

      {/* Key Features */}
      <div className="mb-6 flex-1">
        <span className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">Key Highlights:</span>
        <ul className="space-y-2.5 text-xs text-slate-600">
          {features.slice(0, 4).map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <Check className="w-4 h-4 text-accent-600 shrink-0 mt-0.5" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Actions */}
      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
        <Link
          href={`/${slug}`}
          className="text-xs font-bold text-brand-900 hover:text-accent-600 flex items-center gap-1 transition-colors"
        >
          <span>View Details</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>

        <Link
          href={`/apply?product=${slug.replace(/-/g, '_')}`}
          className="px-4 py-2.5 rounded-xl bg-brand-900 hover:bg-brand-800 text-white font-semibold text-xs transition-colors shadow-sm"
        >
          Apply Now
        </Link>
      </div>
    </div>
  );
}
