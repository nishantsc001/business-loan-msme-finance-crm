'use client';

import React, { useState, useEffect } from 'react';
import { 
  Landmark, 
  Plus, 
  CheckCircle2, 
  Phone, 
  Mail, 
  MapPin, 
  Building2, 
  ShieldCheck, 
  Edit,
  X 
} from 'lucide-react';
import { LendingPartner, LoanProductType } from '@/lib/types';

export default function LendingPartnersPage() {
  const [partners, setPartners] = useState<LendingPartner[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState<'psu_bank' | 'private_bank' | 'nbfc' | 'fintech'>('psu_bank');
  const [minAmount, setMinAmount] = useState(10);
  const [maxAmount, setMaxAmount] = useState(50);
  const [rateRange, setRateRange] = useState('11.5% - 16.5% p.a.');
  const [minVintage, setMinVintage] = useState(2);
  const [minTurnover, setMinTurnover] = useState(40);
  const [spocName, setSpocName] = useState('');
  const [spocContact, setSpocContact] = useState('');
  const [spocEmail, setSpocEmail] = useState('');
  const [dsaCode, setDsaCode] = useState('');
  const [notes, setNotes] = useState('');

  const fetchPartners = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/partners');
      const data = await res.json();
      if (data.partners) setPartners(data.partners);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPartners();
  }, []);

  const handleCreatePartner = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/partners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          category,
          productsOffered: ['unsecured_business_loan', 'msme_loan'],
          minLoanAmountLakhs: Number(minAmount),
          maxLoanAmountLakhs: Number(maxAmount),
          indicativeInterestRateRange: rateRange,
          indicativeMinVintageYears: Number(minVintage),
          indicativeMinTurnoverLakhs: Number(minTurnover),
          biharDistrictsCovered: ['All'],
          dsaCodeOrRef: dsaCode,
          relationshipStatus: 'active',
          spocName,
          spocContact,
          spocEmail,
          internalNotes: notes
        })
      });
      const data = await res.json();
      if (data.partner) {
        setPartners(prev => [data.partner, ...prev]);
        setShowModal(false);
        setName('');
        setSpocName('');
        setSpocContact('');
        setSpocEmail('');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-brand-900 tracking-tight">Associated Institutional Lenders</h2>
          <p className="text-xs text-slate-500 mt-1">
            Manage partner Banks & NBFC credit parameters, DSA channel codes, and branch SPOC details.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 rounded-xl bg-accent-600 hover:bg-accent-700 text-white font-bold text-xs flex items-center gap-2 shadow-md transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Lending Partner</span>
        </button>
      </div>

      {/* Partners Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {partners.map((lp) => (
          <div
            key={lp.id}
            className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-brand-50 text-brand-900 flex items-center justify-center font-bold">
                    <Landmark className="w-5 h-5 text-accent-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-900 text-sm">{lp.name}</h3>
                    <span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                      {lp.category.replace(/_/g, ' ')}
                    </span>
                  </div>
                </div>

                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  {lp.relationshipStatus}
                </span>
              </div>

              {/* Financial Metrics */}
              <div className="grid grid-cols-2 gap-2 p-3 bg-slate-50 rounded-2xl text-xs border border-slate-100">
                <div>
                  <span className="text-slate-400 text-[10px] block">Loan Quantum</span>
                  <span className="font-bold text-brand-900">₹{lp.minLoanAmountLakhs}L - ₹{lp.maxLoanAmountLakhs}L</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] block">Indicative ROI</span>
                  <span className="font-bold text-accent-700">{lp.indicativeInterestRateRange}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] block">Min Vintage</span>
                  <span className="font-semibold text-slate-700">{lp.indicativeMinVintageYears} Years</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] block">Min Turnover</span>
                  <span className="font-semibold text-slate-700">₹{lp.indicativeMinTurnoverLakhs}L / yr</span>
                </div>
              </div>

              {/* DSA Code & SPOC */}
              <div className="space-y-2 text-xs">
                {lp.dsaCodeOrRef && (
                  <div className="flex items-center justify-between text-slate-500">
                    <span>Our DSA Reference Code:</span>
                    <span className="font-mono font-bold text-brand-900">{lp.dsaCodeOrRef}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-slate-100 space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Branch Contact (SPOC):</span>
                  <p className="font-bold text-slate-800">{lp.spocName}</p>
                  <div className="flex items-center gap-3 text-[11px] text-slate-500">
                    <a href={`tel:${lp.spocContact}`} className="hover:text-accent-600 flex items-center gap-1">
                      <Phone className="w-3 h-3" /> {lp.spocContact}
                    </a>
                  </div>
                </div>
              </div>

              {lp.internalNotes && (
                <div className="p-3 bg-slate-50 rounded-xl text-[11px] text-slate-600 italic">
                  &ldquo;{lp.internalNotes}&rdquo;
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-400 flex items-center justify-between">
              <span>Coverage: Bihar Statewide</span>
              <span className="text-accent-700 font-semibold">Active Pipeline</span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Partner Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-lg p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-brand-900 text-base">Register Associated Lending Partner</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePartner} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Lender / Institution Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. ICICI Bank (Commercial Banking)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Institution Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-white"
                  >
                    <option value="psu_bank">Public Sector Bank (PSU)</option>
                    <option value="private_bank">Private Commercial Bank</option>
                    <option value="nbfc">Regulated NBFC</option>
                    <option value="fintech">Institutional Fintech Lender</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">DSA Channel Code</label>
                  <input
                    type="text"
                    placeholder="e.g. DSA-GAYA-088"
                    value={dsaCode}
                    onChange={(e) => setDsaCode(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Min Loan (₹ Lakhs)</label>
                  <input
                    type="number"
                    value={minAmount}
                    onChange={(e) => setMinAmount(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Max Loan (₹ Lakhs)</label>
                  <input
                    type="number"
                    value={maxAmount}
                    onChange={(e) => setMaxAmount(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Rate Range</label>
                  <input
                    type="text"
                    value={rateRange}
                    onChange={(e) => setRateRange(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Min Vintage (Yrs)</label>
                  <input
                    type="number"
                    value={minVintage}
                    onChange={(e) => setMinVintage(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Min Turnover (₹L)</label>
                  <input
                    type="number"
                    value={minTurnover}
                    onChange={(e) => setMinTurnover(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Branch SPOC Name & Designation</label>
                <input
                  type="text"
                  placeholder="e.g. Rakesh Kumar (Chief Manager - SME Credit)"
                  value={spocName}
                  onChange={(e) => setSpocName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">SPOC Mobile</label>
                  <input
                    type="tel"
                    placeholder="94312XXXXX"
                    value={spocContact}
                    onChange={(e) => setSpocContact(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">SPOC Official Email</label>
                  <input
                    type="email"
                    placeholder="sme@bank.com"
                    value={spocEmail}
                    onChange={(e) => setSpocEmail(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Internal Underwriting Notes</label>
                <textarea
                  rows={2}
                  placeholder="Preferred business clusters, fast turnaround rules..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-accent-600 hover:bg-accent-700 text-white font-bold transition-colors shadow-md"
                >
                  Save Partner Configuration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
