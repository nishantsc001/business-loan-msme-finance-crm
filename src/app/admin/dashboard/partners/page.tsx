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
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState<'psu_bank' | 'private_bank' | 'nbfc' | 'fintech'>('psu_bank');
  const [minAmount, setMinAmount] = useState(10);
  const [maxAmount, setMaxAmount] = useState(100);
  const [rateRange, setRateRange] = useState('11.5% - 16.5% p.a.');
  const [minVintage, setMinVintage] = useState(2);
  const [minTurnover, setMinTurnover] = useState(40);
  const [productsOffered, setProductsOffered] = useState<string[]>(['unsecured_business_loan', 'msme_loan']);
  const [spocName, setSpocName] = useState('');
  const [spocContact, setSpocContact] = useState('');
  const [spocEmail, setSpocEmail] = useState('');
  const [dsaCode, setDsaCode] = useState('');
  const [notes, setNotes] = useState('');

  const fetchPartners = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/partners', { cache: 'no-store' });
      const data = await res.json();
      if (res.ok && data.partners) setPartners(data.partners);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPartners();
  }, []);

  const resetForm = () => {
    setName('');
    setCategory('psu_bank');
    setMinAmount(10);
    setMaxAmount(100);
    setRateRange('11.5% - 16.5% p.a.');
    setMinVintage(2);
    setMinTurnover(40);
    setProductsOffered(['unsecured_business_loan', 'msme_loan']);
    setSpocName('');
    setSpocContact('');
    setSpocEmail('');
    setDsaCode('');
    setNotes('');
    setErrorMsg('');
  };

  const toggleProduct = (productKey: string) => {
    setProductsOffered(prev =>
      prev.includes(productKey)
        ? prev.length > 1
          ? prev.filter(p => p !== productKey)
          : prev
        : [...prev, productKey]
    );
  };

  const handleCreatePartner = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = name.trim();
    if (!cleanName) {
      setErrorMsg('Please enter the Bank or NBFC name.');
      return;
    }

    if (Number(maxAmount) < Number(minAmount)) {
      setErrorMsg('Maximum loan amount cannot be less than minimum loan amount.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/admin/partners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          category,
          productsOffered,
          minLoanAmountLakhs: Number(minAmount) || 10,
          maxLoanAmountLakhs: Number(maxAmount) || 100,
          indicativeInterestRateRange: rateRange.trim() || '11.5% - 16.5% p.a.',
          indicativeMinVintageYears: Number(minVintage) || 2,
          indicativeMinTurnoverLakhs: Number(minTurnover) || 40,
          biharDistrictsCovered: ['All'],
          dsaCodeOrRef: dsaCode.trim(),
          relationshipStatus: 'active',
          spocName: spocName.trim(),
          spocContact: spocContact.trim(),
          spocEmail: spocEmail.trim(),
          internalNotes: notes.trim()
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error || `Failed to save partner (HTTP ${res.status}).`);
        return;
      }
      if (data.partner) {
        setPartners(prev => [data.partner, ...prev]);
        setShowModal(false);
        resetForm();
      } else {
        setErrorMsg('Unexpected response from server while saving partner.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Network error while saving lending partner. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeletePartner = async (id: string, partnerName: string) => {
    if (!confirm(`Remove "${partnerName}" from lending partners?`)) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/partners?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setPartners(prev => prev.filter(p => p.id !== id));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setDeletingId(null);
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
                  <p className="font-bold text-slate-800">{lp.spocName || 'Not assigned'}</p>
                  {(lp.spocContact || lp.spocEmail) && (
                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
                      {lp.spocContact && (
                        <a href={`tel:${lp.spocContact}`} className="hover:text-accent-600 flex items-center gap-1">
                          <Phone className="w-3 h-3" /> {lp.spocContact}
                        </a>
                      )}
                      {lp.spocEmail && (
                        <a href={`mailto:${lp.spocEmail}`} className="hover:text-accent-600">
                          {lp.spocEmail}
                        </a>
                      )}
                    </div>
                  )}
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
              <div className="flex items-center gap-3">
                <span className="text-accent-700 font-semibold">Active Pipeline</span>
                <button
                  type="button"
                  onClick={() => handleDeletePartner(lp.id, lp.name)}
                  disabled={deletingId === lp.id}
                  className="text-red-500 hover:text-red-700 font-semibold disabled:opacity-50"
                >
                  {deletingId === lp.id ? 'Removing...' : 'Remove'}
                </button>
              </div>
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
              <button type="button" onClick={() => { setShowModal(false); setErrorMsg(''); }} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            {errorMsg && (
              <div className="mb-3 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                {errorMsg}
              </div>
            )}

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

              <div>
                <label className="block font-bold text-slate-700 mb-1">Products Offered</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { key: 'unsecured_business_loan', label: 'Unsecured Loan' },
                    { key: 'secured_business_loan', label: 'Secured Business' },
                    { key: 'msme_loan', label: 'MSME Finance' },
                    { key: 'loan_against_property', label: 'LAP (Property)' },
                  ].map((item) => (
                    <label
                      key={item.key}
                      className={`flex items-center gap-2 p-2 rounded-xl border cursor-pointer transition-colors ${
                        productsOffered.includes(item.key)
                          ? 'border-accent-500 bg-accent-50/50 text-brand-900 font-semibold'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={productsOffered.includes(item.key)}
                        onChange={() => toggleProduct(item.key)}
                        className="accent-accent-600"
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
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
                  disabled={submitting}
                  className="w-full py-3 rounded-xl bg-accent-600 hover:bg-accent-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold transition-colors shadow-md"
                >
                  {submitting ? 'Saving Partner...' : 'Save Partner Configuration'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
