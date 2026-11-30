'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { calculateEmi, formatIndianCurrency } from '@/lib/calculator';
import { Calculator, ArrowRight, ShieldCheck, PieChart, Sparkles } from 'lucide-react';

export function EmiCalculator({ initialAmount = 2500000, initialRate = 13.5, initialTenure = 36 }: { initialAmount?: number; initialRate?: number; initialTenure?: number }) {
  const [amount, setAmount] = useState<number>(initialAmount);
  const [interestRate, setInterestRate] = useState<number>(initialRate);
  const [tenureMonths, setTenureMonths] = useState<number>(initialTenure);

  const emiData = useMemo(() => {
    return calculateEmi(amount, interestRate, tenureMonths);
  }, [amount, interestRate, tenureMonths]);

  const principalPercent = useMemo(() => {
    if (emiData.totalPayment === 0) return 100;
    return Math.round((amount / emiData.totalPayment) * 100);
  }, [amount, emiData.totalPayment]);

  const interestPercent = 100 - principalPercent;

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl">
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Left Inputs Column */}
        <div className="flex-1 space-y-8">
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-bold text-brand-900">
                Loan Requirement Amount (₹10L - ₹1 Crore)
              </label>
              <span className="text-lg font-extrabold text-brand-900 bg-brand-50 px-3 py-1 rounded-xl border border-brand-100">
                {formatIndianCurrency(amount)}
              </span>
            </div>
            <input
              type="range"
              min={1000000}
              max={10000000}
              step={100000}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full h-2.5 bg-slate-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-600 mt-2 font-medium">
              <span>₹10 Lakh</span>
              <span>₹50 Lakh</span>
              <span>₹1 Crore</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-bold text-brand-900">
                Indicative Annual Interest Rate (% p.a.)
              </label>
              <span className="text-lg font-extrabold text-accent-700 bg-accent-50 px-3 py-1 rounded-xl border border-accent-100">
                {interestRate.toFixed(1)}% p.a.
              </span>
            </div>
            <input
              type="range"
              min={9.5}
              max={24.0}
              step={0.25}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full h-2.5 bg-slate-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-600 mt-2 font-medium">
              <span>9.5% (LAP)</span>
              <span>13.5% (Typical MSME)</span>
              <span>24.0%</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-bold text-brand-900">
                Repayment Tenure (Months)
              </label>
              <span className="text-lg font-extrabold text-brand-900 bg-brand-50 px-3 py-1 rounded-xl border border-brand-100">
                {tenureMonths} Months ({Math.floor(tenureMonths / 12)} Y {tenureMonths % 12 ? `${tenureMonths % 12}M` : ''})
              </span>
            </div>
            <input
              type="range"
              min={12}
              max={84}
              step={6}
              value={tenureMonths}
              onChange={(e) => setTenureMonths(Number(e.target.value))}
              className="w-full h-2.5 bg-slate-200 rounded-lg cursor-pointer"
            />
            {/* Quick Tenure Pills */}
            <div className="flex flex-wrap gap-2 mt-3">
              {[12, 24, 36, 48, 60, 84].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTenureMonths(t)}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${tenureMonths === t ? 'bg-brand-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                  {t} M ({t / 12} Y)
                </button>
              ))}
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-700 flex items-start gap-2 border border-slate-200">
            <ShieldCheck className="w-4 h-4 text-accent-700 shrink-0 mt-0.5" />
            <span>
              Note: Calculations are indicative using reducing balance methodology. Final interest rate, processing charges, and tenure are determined by the institutional lender following file evaluation.
            </span>
          </div>
        </div>

        {/* Right Output Card */}
        <div className="lg:w-96 bg-brand-950 text-white rounded-2xl p-7 flex flex-col justify-between shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-6 -mr-6 w-36 h-36 bg-accent-500/10 rounded-full blur-2xl pointer-events-none" />

          <div>
            <span className="text-xs font-bold text-accent-400 uppercase tracking-wider block mb-1">
              Estimated Monthly Outgo
            </span>
            <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-6">
              {formatIndianCurrency(emiData.monthlyEmi)}
              <span className="text-xs font-medium text-slate-400 block sm:inline sm:ml-2">/ month</span>
            </div>

            <div className="space-y-4 pt-4 border-t border-brand-800 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Principal Loan Amount</span>
                <span className="font-bold text-white text-sm">{formatIndianCurrency(amount)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Total Interest Payable</span>
                <span className="font-bold text-accent-400 text-sm">{formatIndianCurrency(emiData.totalInterest)}</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-brand-800/60">
                <span className="text-slate-300 font-semibold">Total Repayment Outflow</span>
                <span className="font-bold text-white text-base">{formatIndianCurrency(emiData.totalPayment)}</span>
              </div>
            </div>

            {/* Visual Ratio Bar */}
            <div className="mt-6">
              <div className="flex justify-between text-[11px] text-slate-400 mb-1.5 font-medium">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-accent-500 inline-block" />
                  Principal ({principalPercent}%)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                  Interest ({interestPercent}%)
                </span>
              </div>
              <div className="w-full h-3 bg-brand-900 rounded-full overflow-hidden flex">
                <div style={{ width: `${principalPercent}%` }} className="bg-accent-500 h-full transition-all duration-300" />
                <div style={{ width: `${interestPercent}%` }} className="bg-amber-400 h-full transition-all duration-300" />
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-brand-800">
            <Link
              href={`/apply?amount=${amount / 100000}&tenure=${tenureMonths}`}
              className="w-full py-3.5 px-4 rounded-xl bg-accent-600 hover:bg-accent-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-accent-600/30 transition-all hover:-translate-y-0.5"
            >
              <span>Apply for ₹{amount / 100000} Lakh Loan</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <p className="text-[11px] text-center text-slate-400 mt-2">
              Carry this calculation directly into your application
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
