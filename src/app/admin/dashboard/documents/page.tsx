'use client';

import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  ShieldCheck, 
  Search, 
  AlertTriangle, 
  Lock,
  Download,
  Eye,
  Building2 
} from 'lucide-react';
import { Lead, LeadDocument } from '@/lib/types';

export default function DocumentManagementPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLeadId, setSelectedLeadId] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/leads')
      .then(res => res.json())
      .then(data => {
        if (data.leads) {
          setLeads(data.leads);
          if (data.leads[0]) setSelectedLeadId(data.leads[0].id);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const selectedLead = leads.find(l => l.id === selectedLeadId) || leads[0];

  // Standard checklist items required for business financing
  const standardChecklist = [
    { type: 'pan', label: 'Promoter & Business PAN Card', required: true, desc: 'Self-attested clear copy' },
    { type: 'gst_returns', label: '12 Months GSTR-3B & GSTR-1', required: true, desc: 'Monthly filed challans with acknowledgement' },
    { type: 'itr', label: 'Last 2 to 3 Years ITR with Financials', required: true, desc: 'Computation sheets, CA signed Balance Sheet & P&L' },
    { type: 'bank_statement', label: '12 Months Current Account Statement', required: true, desc: 'Original downloadable netbanking e-statement PDF' },
    { type: 'udyam', label: 'Udyam MSME Registration Certificate', required: true, desc: 'Active MSME registration' },
    { type: 'electricity_bill', label: 'Operating Premises Electricity Bill', required: true, desc: 'Latest 2 months bill for factory/godown/shop' },
    { type: 'property_paper', label: 'Chain Title Deeds (For Secured / LAP)', required: selectedLead?.loanProduct === 'secured_business_loan' || selectedLead?.loanProduct === 'loan_against_property', desc: 'Registered Sale Deed, Jamabandi, and Mutation receipts' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-brand-900 tracking-tight">Dossier Document Management</h2>
          <p className="text-xs text-slate-500 mt-1">
            Secure verification, compliance review, and lender-ready packaging of applicant financial files.
          </p>
        </div>

        {/* Security Notice Pill */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 text-amber-900 text-xs font-semibold border border-amber-200">
          <Lock className="w-4 h-4 text-amber-600" />
          <span>Role-Based Restricted Storage Access</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Leads Selector List */}
        <div className="bg-white rounded-3xl border border-slate-200 p-5 space-y-4 shadow-sm h-fit">
          <h3 className="font-bold text-brand-900 text-sm">Select Lead Dossier</h3>
          <div className="space-y-2 max-h-[500px] overflow-y-auto">
            {leads.map((l) => (
              <button
                key={l.id}
                onClick={() => setSelectedLeadId(l.id)}
                className={`w-full text-left p-3 rounded-2xl border text-xs transition-all ${
                  selectedLead?.id === l.id
                    ? 'border-brand-900 bg-brand-50/60 ring-1 ring-brand-900'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between font-bold text-brand-900 mb-0.5">
                  <span>{l.fullName}</span>
                  <span className="font-mono text-[10px] text-slate-400">{l.id}</span>
                </div>
                <p className="text-slate-500 truncate">{l.businessName}</p>
                <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1.5 pt-1.5 border-t border-slate-200/50">
                  <span>{l.district.split(' ')[0]}</span>
                  <span className="font-bold text-accent-700">₹{l.requiredAmountLakhs}L</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Selected Lead Document Checklist & Verified Files */}
        <div className="lg:col-span-2 space-y-6">
          {selectedLead && (
            <>
              {/* Lead Info Banner */}
              <div className="bg-brand-950 text-white rounded-3xl p-6 flex items-center justify-between shadow-lg">
                <div>
                  <span className="text-[10px] font-bold text-accent-400 uppercase tracking-wider">
                    Active Dossier Verification
                  </span>
                  <h3 className="text-xl font-bold text-white mt-0.5">{selectedLead.businessName}</h3>
                  <p className="text-xs text-slate-300">
                    Proprietor: {selectedLead.fullName} • Phone: {selectedLead.mobile} • District: {selectedLead.district}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 uppercase block">Facility</span>
                  <span className="font-bold text-white text-sm capitalize">{selectedLead.loanProduct.replace(/_/g, ' ')}</span>
                  <span className="block text-xs font-bold text-accent-400">₹{selectedLead.requiredAmountLakhs} Lakhs</span>
                </div>
              </div>

              {/* Verified Documents in Dossier */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h4 className="font-bold text-brand-900 text-sm">Uploaded & Collected Files</h4>
                  <span className="text-xs text-slate-400">{selectedLead.documents?.length || 0} files on record</span>
                </div>

                {selectedLead.documents && selectedLead.documents.length > 0 ? (
                  <div className="space-y-3">
                    {selectedLead.documents.map((doc) => (
                      <div
                        key={doc.id}
                        className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center font-bold text-slate-700">
                            <FileText className="w-4 h-4 text-accent-600" />
                          </div>
                          <div>
                            <span className="font-bold text-slate-800 block">{doc.fileName}</span>
                            <span className="text-[11px] text-slate-400">
                              {(doc.fileSize / 1024).toFixed(0)} KB • Uploaded {new Date(doc.uploadedAt).toLocaleDateString('en-IN')}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            doc.status === 'verified'
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : 'bg-amber-50 text-amber-800 border border-amber-200'
                          }`}>
                            {doc.status.replace(/_/g, ' ')}
                          </span>

                          <button
                            type="button"
                            onClick={() => alert(`Accessing restricted document: ${doc.fileName} for lead ${selectedLead.id}. Encrypted transmission active.`)}
                            className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700"
                            title="Preview File"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-300 text-xs text-slate-500 space-y-1">
                    <p className="font-semibold text-slate-700">No customer files uploaded online yet.</p>
                    <p className="text-[11px] text-slate-400">Documents collected via doorstep executive or official WhatsApp/email are queued for verification.</p>
                  </div>
                )}
              </div>

              {/* Standard Mandatory Checklist for Institutional Underwriting */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h4 className="font-bold text-brand-900 text-sm">Institutional Underwriting Checklist</h4>
                  <span className="text-xs text-slate-400 font-medium">Bank & NBFC Sanction Requirements</span>
                </div>

                <div className="space-y-3">
                  {standardChecklist.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl border border-slate-200 flex items-start justify-between gap-4 text-xs"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900">{item.label}</span>
                          {item.required && (
                            <span className="text-[10px] font-semibold text-red-600 bg-red-50 px-1.5 py-0.5 rounded">
                              Mandatory
                            </span>
                          )}
                        </div>
                        <p className="text-slate-500 text-[11px]">{item.desc}</p>
                      </div>

                      <div className="shrink-0">
                        <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 font-semibold text-[11px]">
                          Pending Collection
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
