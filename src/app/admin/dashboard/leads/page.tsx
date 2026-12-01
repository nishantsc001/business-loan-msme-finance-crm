'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Phone, 
  MessageSquare, 
  Eye, 
  Calendar, 
  ArrowUpDown,
  Building,
  User,
  CheckCircle2,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import { Lead, Employee, LendingPartner, LeadStatus, LoanProductType } from '@/lib/types';
import { BIHAR_DISTRICTS } from '@/lib/bihar-data';
import { StatusBadge, ALL_LEAD_STATUSES } from '@/components/StatusBadge';
import { LeadDetailModal } from '@/components/LeadDetailModal';

export default function LeadsManagementPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [partners, setPartners] = useState<LendingPartner[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<string>('all');
  const [minAmount, setMinAmount] = useState<number>(0);
  const [maxAmount, setMaxAmount] = useState<number>(100);
  const [sortBy, setSortBy] = useState<'date_desc' | 'date_asc' | 'amount_desc' | 'amount_asc'>('date_desc');

  // Selected lead for modal inspection
  const [activeLead, setActiveLead] = useState<Lead | null>(null);

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/leads');
      const data = await res.json();
      if (data.leads) setLeads(data.leads);

      const empRes = await fetch('/api/admin/employees');
      const empData = await empRes.json();
      if (empData.employees) setEmployees(empData.employees);

      const partRes = await fetch('/api/admin/partners');
      const partData = await partRes.json();
      if (partData.partners) setPartners(partData.partners);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  // Filter & Search
  const filteredLeads = useMemo(() => {
    return leads.filter((l) => {
      // 1. Text Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = l.fullName.toLowerCase().includes(q);
        const matchesBusiness = l.businessName.toLowerCase().includes(q);
        const matchesPhone = l.mobile.includes(q);
        const matchesId = l.id.toLowerCase().includes(q);
        const matchesCity = l.city?.toLowerCase().includes(q);
        if (!matchesName && !matchesBusiness && !matchesPhone && !matchesId && !matchesCity) {
          return false;
        }
      }

      // 2. Status
      if (selectedStatus !== 'all' && l.status !== selectedStatus) {
        return false;
      }

      // 3. District
      if (selectedDistrict !== 'all' && !l.district.toLowerCase().includes(selectedDistrict.toLowerCase())) {
        return false;
      }

      // 4. Product
      if (selectedProduct !== 'all' && l.loanProduct !== selectedProduct) {
        return false;
      }

      // 5. Amount
      if (l.requiredAmountLakhs < minAmount || l.requiredAmountLakhs > maxAmount) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'date_desc') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sortBy === 'date_asc') return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      if (sortBy === 'amount_desc') return b.requiredAmountLakhs - a.requiredAmountLakhs;
      if (sortBy === 'amount_asc') return a.requiredAmountLakhs - b.requiredAmountLakhs;
      return 0;
    });
  }, [leads, searchQuery, selectedStatus, selectedDistrict, selectedProduct, minAmount, maxAmount, sortBy]);

  const handleLeadUpdated = (updated: Lead) => {
    setLeads(prev => prev.map(l => l.id === updated.id ? updated : l));
    if (activeLead && activeLead.id === updated.id) {
      setActiveLead(updated);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-brand-900 tracking-tight">Lead Management Pipeline</h2>
          <p className="text-xs text-slate-500 mt-1">
            Track, qualify, assign, and submit business loan applications across Bihar.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchLeads}
            type="button"
            className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition-colors shadow-sm"
            title="Refresh leads"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>

          <a
            href="/api/admin/leads?format=csv"
            download
            className="px-4 py-2.5 rounded-xl bg-brand-900 hover:bg-brand-800 text-white font-bold text-xs flex items-center gap-2 transition-colors shadow-md"
          >
            <Download className="w-4 h-4 text-accent-400" />
            <span>Export CSV</span>
          </a>
        </div>
      </div>

      {/* Filter Ribbon */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Search Box */}
          <div className="relative sm:col-span-2 lg:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search by ID, name, business or mobile..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-900"
            />
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full p-2 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-brand-900"
            >
              <option value="all">All Pipeline Statuses</option>
              {ALL_LEAD_STATUSES.map(s => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </div>

          {/* District Filter */}
          <div>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full p-2 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-brand-900"
            >
              <option value="all">All Bihar Districts (38)</option>
              {BIHAR_DISTRICTS.map(d => (
                <option key={d.id} value={d.name}>{d.name}</option>
              ))}
            </select>
          </div>

          {/* Product Filter */}
          <div>
            <select
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              className="w-full p-2 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-brand-900"
            >
              <option value="all">All Loan Products</option>
              <option value="unsecured_business_loan">Unsecured Business Loan</option>
              <option value="secured_business_loan">Secured Business Loan</option>
              <option value="msme_loan">MSME Business Loan</option>
              <option value="loan_against_property">Loan Against Property (LAP)</option>
            </select>
          </div>
        </div>

        {/* Secondary Filters Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
          <div className="flex items-center gap-4">
            <span className="font-semibold text-slate-700">Sort by:</span>
            <div className="flex items-center gap-1.5">
              {[
                { id: 'date_desc', label: 'Newest First' },
                { id: 'amount_desc', label: 'Highest Amount' },
                { id: 'amount_asc', label: 'Lowest Amount' }
              ].map(sort => (
                <button
                  key={sort.id}
                  onClick={() => setSortBy(sort.id as any)}
                  className={`px-3 py-1 rounded-lg border font-medium transition-colors ${sortBy === sort.id ? 'bg-brand-900 text-white border-brand-900' : 'border-slate-200 hover:bg-slate-50'}`}
                >
                  {sort.label}
                </button>
              ))}
            </div>
          </div>

          <div className="text-slate-600 font-semibold">
            Showing <span className="text-brand-900 font-bold">{filteredLeads.length}</span> of {leads.length} leads
          </div>
        </div>
      </div>

      {/* Main Leads List: Responsive Card View on Mobile, Full Data Table on Desktop */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {/* MOBILE CARD VIEW (< md) */}
        <div className="md:hidden divide-y divide-slate-100">
          {filteredLeads.length > 0 ? (
            filteredLeads.map((lead) => (
              <div key={lead.id} className="p-4 space-y-3 hover:bg-slate-50 transition-colors">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveLead(lead)}
                      className="font-mono font-bold text-brand-900 text-xs bg-slate-100 hover:bg-slate-200 px-2 py-1 rounded-lg"
                    >
                      {lead.id}
                    </button>
                    <span className="text-[11px] text-slate-400">
                      {new Date(lead.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                    </span>
                  </div>
                  <StatusBadge status={lead.status} />
                </div>

                <div>
                  <h4 className="text-sm font-bold text-slate-900">{lead.fullName}</h4>
                  <p className="text-xs text-slate-600 font-medium">{lead.businessName}</p>
                  <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px] text-slate-400">
                    <span>{lead.businessType}</span>
                    <span>•</span>
                    <span className="font-semibold text-slate-700">{lead.district}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">Facility / Amount</span>
                    <span className="text-sm font-extrabold text-brand-900">₹{lead.requiredAmountLakhs} Lakh</span>
                    <span className="text-[11px] text-slate-500 block capitalize">
                      {lead.loanProduct.replace(/_/g, ' ')}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">Assigned</span>
                    <span className="text-xs text-slate-700 font-medium">
                      {lead.assignedEmployeeName || <span className="italic text-slate-400">Unassigned</span>}
                    </span>
                  </div>
                </div>

                {/* Mobile Quick Action Buttons */}
                <div className="pt-2 border-t border-slate-100 grid grid-cols-3 gap-2">
                  <a
                    href={`tel:${lead.mobile}`}
                    className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-brand-900 text-xs font-semibold"
                  >
                    <Phone className="w-3.5 h-3.5 text-accent-600" />
                    <span>Call</span>
                  </a>

                  {lead.consentContact ? (
                    <a
                      href={`https://wa.me/91${lead.mobile}?text=${encodeURIComponent(`Hello ${lead.fullName}, Pragati Business Finance regarding your business loan enquiry ${lead.id}.`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                      <span>WhatsApp</span>
                    </a>
                  ) : (
                    <button
                      disabled
                      className="flex items-center justify-center gap-1 py-2 px-3 rounded-xl bg-slate-50 text-slate-400 text-xs opacity-60 cursor-not-allowed"
                    >
                      <span>No WA</span>
                    </button>
                  )}

                  <button
                    onClick={() => setActiveLead(lead)}
                    className="flex items-center justify-center gap-1 py-2 px-3 rounded-xl bg-brand-900 hover:bg-brand-800 text-white text-xs font-semibold shadow-sm"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View File</span>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-slate-400 text-xs">
              No business loan leads match your current filter criteria.
            </div>
          )}
        </div>

        {/* DESKTOP TABLE VIEW (hidden on md and down) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-100">
              <tr>
                <th className="py-3.5 px-4">Lead ID</th>
                <th className="py-3.5 px-4">Customer & Phone</th>
                <th className="py-3.5 px-4">Enterprise / Trade</th>
                <th className="py-3.5 px-4">District</th>
                <th className="py-3.5 px-4">Product</th>
                <th className="py-3.5 px-4">Amount</th>
                <th className="py-3.5 px-4">Pipeline Status</th>
                <th className="py-3.5 px-4">Assigned To</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLeads.length > 0 ? (
                filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-brand-900">
                      <button
                        onClick={() => setActiveLead(lead)}
                        className="hover:underline text-brand-900 font-bold"
                      >
                        {lead.id}
                      </button>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-bold text-slate-900 block">{lead.fullName}</span>
                      <a href={`tel:${lead.mobile}`} className="text-slate-400 hover:text-accent-700">
                        {lead.mobile}
                      </a>
                    </td>

                    <td className="py-3.5 px-4 max-w-[180px]">
                      <span className="font-semibold text-slate-800 block truncate" title={lead.businessName}>
                        {lead.businessName}
                      </span>
                      <span className="text-[11px] text-slate-400 truncate block">
                        {lead.businessType}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-slate-600 font-medium whitespace-nowrap">
                      {lead.district.split(' ')[0]}
                    </td>

                    <td className="py-3.5 px-4 text-slate-700 font-medium whitespace-nowrap capitalize">
                      {lead.loanProduct.replace(/_/g, ' ')}
                    </td>

                    <td className="py-3.5 px-4 font-bold text-brand-900 whitespace-nowrap">
                      ₹{lead.requiredAmountLakhs} Lakh
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <StatusBadge status={lead.status} />
                    </td>

                    <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap font-medium">
                      {lead.assignedEmployeeName || <span className="text-slate-300 italic">Unassigned</span>}
                    </td>

                    <td className="py-3.5 px-4 text-slate-400 text-[11px] whitespace-nowrap">
                      {new Date(lead.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                    </td>

                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setActiveLead(lead)}
                          className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                          title="View Full Lead Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <a
                          href={`tel:${lead.mobile}`}
                          className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-accent-700 transition-colors"
                          title="Call Lead"
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </a>
                        {lead.consentContact && (
                          <a
                            href={`https://wa.me/91${lead.mobile}?text=${encodeURIComponent(`Hello ${lead.fullName}, Pragati Business Finance regarding your business loan enquiry ${lead.id}.`)}`}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition-colors"
                            title="WhatsApp"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={10} className="py-12 text-center text-slate-400">
                    No business loan leads match your current filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Full Lead Inspection & Action Modal */}
      <LeadDetailModal
        lead={activeLead}
        employees={employees}
        partners={partners}
        onClose={() => setActiveLead(null)}
        onUpdate={handleLeadUpdated}
      />
    </div>
  );
}
