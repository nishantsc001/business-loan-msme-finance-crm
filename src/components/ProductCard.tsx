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
  image?: string;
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
  image,
  popular = false
}: ProductCardProps) {
  return (
    <div className={`relative flex flex-col bg-white rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border ${popular ? 'border-accent-500 shadow-lg shadow-accent-500/5 ring-1 ring-accent-500/20' : 'border-slate-200 shadow-sm'}`}>
      {popular && (
        <div className="absolute top-3 left-4 z-10 bg-accent-600 text-white text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full shadow-md">
          Most In-Demand in Bihar
        </div>
      )}

      {image && (
        <div className="relative h-44 w-full overflow-hidden bg-slate-100">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
          <span className="absolute bottom-3 left-4 text-xs font-semibold text-white bg-black/40 backdrop-blur-md px-2.5 py-0.5 rounded-lg border border-white/20">
            {badge}
          </span>
        </div>
      )}

      <div className="p-6 sm:p-7 flex flex-col flex-1">
        <div className="mb-3">
          {!image && (
            <span className="inline-block text-xs font-semibold text-accent-700 bg-accent-50 px-2.5 py-1 rounded-lg mb-2">
              {badge}
            </span>
          )}
          <h3 className="text-xl font-bold text-brand-900 tracking-tight">{title}</h3>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5 min-h-[38px]">
          {shortDescription}
        </p>

        {/* Metrics Row */}
        <div className="grid grid-cols-2 gap-2.5 p-3.5 bg-slate-50 rounded-2xl mb-5 text-xs border border-slate-100">
          <div>
            <span className="block text-slate-400 font-medium text-[10px] uppercase">Loan Quantum</span>
            <span className="font-bold text-brand-900 text-xs sm:text-sm">{minAmount} - {maxAmount}</span>
          </div>
          <div>
            <span className="block text-slate-400 font-medium text-[10px] uppercase">Tenure</span>
            <span className="font-bold text-brand-900 text-xs sm:text-sm">{tenure}</span>
          </div>
          <div>
            <span className="block text-slate-400 font-medium text-[10px] uppercase">Indicative ROI</span>
            <span className="font-bold text-accent-600 text-xs sm:text-sm">{roi}</span>
          </div>
          <div>
            <span className="block text-slate-400 font-medium text-[10px] uppercase">Lenders</span>
            <span className="font-bold text-slate-700 text-xs sm:text-sm">Banks & NBFCs</span>
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-6 flex-1">
          <span className="block text-[11px] font-bold text-slate-900 uppercase tracking-wider mb-2.5">Key Highlights:</span>
          <ul className="space-y-2 text-xs text-slate-600">
            {features.slice(0, 3).map((feature, idx) => (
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
            <span>Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <Link
            href={`/apply?product=${slug.replace(/-/g, '_')}`}
            className="px-4 py-2 rounded-xl bg-brand-900 hover:bg-brand-800 text-white font-semibold text-xs transition-colors shadow-sm"
          >
            Apply Now
          </Link>
        </div>
      </div>
    </div>
  );
}
