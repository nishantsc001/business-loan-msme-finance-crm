'use client';

import React, { useState } from 'react';
import { 
  X, 
  Phone, 
  MessageSquare, 
  Calendar, 
  User, 
  Building2, 
  Banknote, 
  FileText, 
  ShieldCheck, 
  Clock, 
  Send, 
  CheckCircle2, 
  AlertCircle,
  ExternalLink,
  Landmark,
  UserCheck
} from 'lucide-react';
import { Lead, LeadStatus, Employee, LendingPartner } from '@/lib/types';
import { StatusBadge, ALL_LEAD_STATUSES } from './StatusBadge';

interface Props {
  lead: Lead | null;
  employees: Employee[];
  partners: LendingPartner[];
  onClose: () => void;
  onUpdate: (updatedLead: Lead) => void;
}

export function LeadDetailModal({ lead, employees, partners, onClose, onUpdate }: Props) {
  if (!lead) return null;

  const [activeTab, setActiveTab] = useState<'profile' | 'notes' | 'history'>('profile');
  const [newNote, setNewNote] = useState('');
  const [savingNote, setSavingNote] = useState(false);
  const [savingStatus, setSavingStatus] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<LeadStatus>(lead.status);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(lead.assignedEmployeeId || '');
  const [selectedLenderId, setSelectedLenderId] = useState(lead.assignedLenderId || '');
  const [lenderRef, setLenderRef] = useState(lead.lenderApplicationRef || '');
  const [sanctionAmount, setSanctionAmount] = useState(lead.sanctionAmountLakhs || '');
  const [nextFollowUpDate, setNextFollowUpDate] = useState(lead.nextFollowUpDate || '');

  const handleStatusChange = async (newStat: LeadStatus) => {
    setSelectedStatus(newStat);
    setSavingStatus(true);
    try {
      const res = await fetch(`/api/admin/leads/${lead.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: newStat,
          modifierName: 'Admin Officer'
        })
      });
      const data = await res.json();
      if (data.lead) onUpdate(data.lead);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingStatus(false);
    }
  };

  const handleAssignmentSave = async () => {
    const emp = employees.find(e => e.id === selectedEmployeeId);
    const lp = partners.find(p => p.id === selectedLenderId);

    try {
      const res = await fetch(`/api/admin/leads/${lead.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          assignedEmployeeId: selectedEmployeeId,
          assignedEmployeeName: emp?.name || '',
          assignedLenderId: selectedLenderId,
          assignedLenderName: lp?.name || '',
          lenderApplicationRef: lenderRef,
          sanctionAmountLakhs: sanctionAmount ? Number(sanctionAmount) : undefined,
          nextFollowUpDate: nextFollowUpDate || undefined
        })
      });
      const data = await res.json();
      if (data.lead) onUpdate(data.lead);
      alert('Lead assignment & pipeline details updated successfully.');
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    setSavingNote(true);
    try {
      const res = await fetch(`/api/admin/leads/${lead.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'add_note',
          noteContent: newNote.trim(),
          modifierName: 'Admin Officer'
        })
      });
      const data = await res.json();
      if (data.lead) {
        onUpdate(data.lead);
        setNewNote('');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSavingNote(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-4xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        {/* Modal Top Bar */}
        <div className="bg-brand-950 text-white p-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-accent-600 text-white flex items-center justify-center font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-white">{lead.fullName}</span>
                <span className="text-xs font-mono bg-brand-900 px-2 py-0.5 rounded text-accent-400">
                  {lead.id}
                </span>
              </div>
              <p className="text-xs text-slate-300">
                {lead.businessName} • {lead.district}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <StatusBadge status={lead.status} />
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-brand-900 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Quick Action Ribbon */}
        <div className="bg-slate-50 border-b border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700">Quick Actions:</span>
            <a
              href={`tel:${lead.mobile}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-accent-600" />
              <span>Call ({lead.mobile})</span>
            </a>

            {lead.consentContact && (
              <a
                href={`https://wa.me/91${lead.mobile}?text=${encodeURIComponent(`Hello ${lead.fullName}, this is Pragati Business Finance (Gaya, Bihar) regarding your business loan enquiry ${lead.id}.`)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                <span>WhatsApp (Consented)</span>
              </a>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-500">Pipeline Status:</span>
            <select
              value={selectedStatus}
              onChange={(e) => handleStatusChange(e.target.value as LeadStatus)}
              disabled={savingStatus}
              className="px-3 py-1 rounded-lg border border-slate-200 text-xs font-bold text-brand-900 bg-white"
            >
              {ALL_LEAD_STATUSES.map(s => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-slate-200 px-6 flex gap-6 text-xs font-bold">
          <button
            onClick={() => setActiveTab('profile')}
            className={`py-3 border-b-2 transition-colors ${activeTab === 'profile' ? 'border-brand-900 text-brand-900' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
          >
            Full Profile & Assignment
          </button>
          <button
            onClick={() => setActiveTab('notes')}
            className={`py-3 border-b-2 transition-colors flex items-center gap-1.5 ${activeTab === 'notes' ? 'border-brand-900 text-brand-900' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
          >
            <span>Internal Notes</span>
            <span className="bg-slate-100 px-2 py-0.5 rounded-full text-[10px] text-slate-600 font-semibold">
              {lead.notes?.length || 0}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`py-3 border-b-2 transition-colors flex items-center gap-1.5 ${activeTab === 'history' ? 'border-brand-900 text-brand-900' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
          >
            <span>Status Audit Trail</span>
            <span className="bg-slate-100 px-2 py-0.5 rounded-full text-[10px] text-slate-600 font-semibold">
              {lead.history?.length || 0}
            </span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {activeTab === 'profile' && (
            <div className="space-y-6">
              {/* Assignment & Lender Section */}
              <div className="p-5 rounded-2xl bg-brand-50 border border-brand-100 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Assigned Executive:</label>
                  <select
                    value={selectedEmployeeId}
                    onChange={(e) => setSelectedEmployeeId(e.target.value)}
                    className="w-full p-2 rounded-xl border border-slate-200 bg-white"
                  >
                    <option value="">-- Unassigned --</option>
                    {employees.map(emp => (
                      <option key={emp.id} value={emp.id}>{emp.name} ({emp.role})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Lending Partner Routed:</label>
                  <select
                    value={selectedLenderId}
                    onChange={(e) => setSelectedLenderId(e.target.value)}
                    className="w-full p-2 rounded-xl border border-slate-200 bg-white"
                  >
                    <option value="">-- Select Partner Bank/NBFC --</option>
                    {partners.map(lp => (
                      <option key={lp.id} value={lp.id}>{lp.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Lender App Ref / Loan No:</label>
                  <input
                    type="text"
                    placeholder="e.g. SBI-SME-9912"
                    value={lenderRef}
                    onChange={(e) => setLenderRef(e.target.value)}
                    className="w-full p-2 rounded-xl border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Sanctioned Amount (₹ Lakhs):</label>
                  <input
                    type="number"
                    placeholder="e.g. 35"
                    value={sanctionAmount}
                    onChange={(e) => setSanctionAmount(e.target.value)}
                    className="w-full p-2 rounded-xl border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Next Follow-Up Date:</label>
                  <input
                    type="date"
                    value={nextFollowUpDate}
                    onChange={(e) => setNextFollowUpDate(e.target.value)}
                    className="w-full p-2 rounded-xl border border-slate-200"
                  />
                </div>

                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={handleAssignmentSave}
                    className="w-full py-2 px-3 rounded-xl bg-brand-900 hover:bg-brand-800 text-white font-bold transition-colors shadow-sm"
                  >
                    Save Assignment Changes
                  </button>
                </div>
              </div>

              {/* Personal & Business Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Step 1 & 2 */}
                <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3 text-xs">
                  <h4 className="font-bold text-brand-900 border-b border-slate-100 pb-2 flex items-center gap-1.5">
                    <User className="w-4 h-4 text-accent-600" />
                    <span>Personal & Business Identification</span>
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-slate-600">
                    <div>
                      <span className="text-slate-400 block">Applicant:</span>
                      <span className="font-semibold text-slate-900">{lead.fullName}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Mobile:</span>
                      <span className="font-semibold text-slate-900">{lead.mobile}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Email:</span>
                      <span className="font-semibold text-slate-900">{lead.email || 'N/A'}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">District:</span>
                      <span className="font-semibold text-slate-900">{lead.district}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">City/Town:</span>
                      <span className="font-semibold text-slate-900">{lead.city || 'N/A'}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Pincode:</span>
                      <span className="font-semibold text-slate-900">{lead.pincode || 'N/A'}</span>
                    </div>
                    <div className="col-span-2 pt-2 border-t border-slate-100">
                      <span className="text-slate-400 block">Trade / Business Name:</span>
                      <span className="font-bold text-brand-900 text-sm">{lead.businessName}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Industry Nature:</span>
                      <span className="font-semibold text-slate-900">{lead.businessType}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Legal Constitution:</span>
                      <span className="font-semibold text-slate-900 capitalize">{lead.constitution}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Vintage:</span>
                      <span className="font-semibold text-slate-900">{lead.businessVintageYears} Years</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">GST Status:</span>
                      <span className="font-semibold text-slate-900 capitalize">{lead.gstStatus}</span>
                    </div>
                  </div>
                </div>

                {/* Step 3 & 4 */}
                <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3 text-xs">
                  <h4 className="font-bold text-brand-900 border-b border-slate-100 pb-2 flex items-center gap-1.5">
                    <Banknote className="w-4 h-4 text-accent-600" />
                    <span>Loan Demand & Financial Indicators</span>
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-slate-600">
                    <div>
                      <span className="text-slate-400 block">Facility Requested:</span>
                      <span className="font-bold text-accent-700 capitalize">{lead.loanProduct.replace(/_/g, ' ')}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Required Quantum:</span>
                      <span className="text-base font-extrabold text-brand-900">₹{lead.requiredAmountLakhs} Lakhs</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Preferred Tenure:</span>
                      <span className="font-semibold text-slate-900">{lead.preferredTenureMonths} Months</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Annual Turnover:</span>
                      <span className="font-semibold text-slate-900">₹{lead.annualTurnoverLakhs} Lakhs</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-slate-400 block">Stated Loan Purpose:</span>
                      <p className="text-slate-700 italic">{lead.loanPurpose}</p>
                    </div>
                    <div className="pt-2 border-t border-slate-100">
                      <span className="text-slate-400 block">Existing Loans:</span>
                      <span className="font-semibold text-slate-900">{lead.existingLoans ? `Yes (₹${lead.existingMonthlyEmi}/mo)` : 'None'}</span>
                    </div>
                    <div className="pt-2 border-t border-slate-100">
                      <span className="text-slate-400 block">ITR Availability:</span>
                      <span className="font-semibold text-slate-900 capitalize">{lead.itrAvailability.replace(/_/g, ' ')}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Bank Statements:</span>
                      <span className="font-semibold text-slate-900 capitalize">{lead.bankStatementAvailability.replace(/_/g, ' ')}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">CIBIL Score:</span>
                      <span className="font-semibold text-slate-900">{lead.approxCibilScore || 'Not specified'}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Property Collateral:</span>
                      <span className="font-semibold text-slate-900">
                        {lead.propertyCollateralAvailable ? `Yes (${lead.propertyType}, ~₹${lead.approxPropertyMarketValueLakhs}L)` : 'No Collateral'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Attribution & Consent Audit */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px] text-slate-500">
                <div>
                  <span className="block text-slate-400">Lead Source:</span>
                  <span className="font-semibold text-slate-800 capitalize">{lead.leadSource}</span>
                </div>
                <div>
                  <span className="block text-slate-400">UTM Source / Campaign:</span>
                  <span className="font-semibold text-slate-800">{lead.utmSource || 'direct'} / {lead.utmCampaign || 'none'}</span>
                </div>
                <div>
                  <span className="block text-slate-400">Consent Timestamp:</span>
                  <span className="font-semibold text-slate-800">{new Date(lead.consentTimestamp).toLocaleString('en-IN')}</span>
                </div>
                <div>
                  <span className="block text-slate-400">Applicant IP Address:</span>
                  <span className="font-mono text-slate-800">{lead.ipAddress || '127.0.0.1'}</span>
                </div>
              </div>
            </div>
          )}

          {/* Notes Tab */}
          {activeTab === 'notes' && (
            <div className="space-y-6">
              <form onSubmit={handleAddNote} className="space-y-3">
                <label className="block text-xs font-bold text-slate-700">Add Internal Case Note:</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Record customer discussion, document requirements, or lender conversation..."
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  className="w-full p-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:border-brand-900"
                />
                <button
                  type="submit"
                  disabled={savingNote || !newNote.trim()}
                  className="px-4 py-2 rounded-xl bg-accent-600 hover:bg-accent-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{savingNote ? 'Saving...' : 'Add Note to Dossier'}</span>
                </button>
              </form>

              <div className="space-y-3 pt-4 border-t border-slate-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Dossier Notes History</h4>
                {lead.notes && lead.notes.length > 0 ? (
                  lead.notes.map((note) => (
                    <div key={note.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                      <div className="flex items-center justify-between text-slate-400 text-[10px]">
                        <span className="font-semibold text-slate-700">{note.authorName}</span>
                        <span>{new Date(note.createdAt).toLocaleString('en-IN')}</span>
                      </div>
                      <p className="text-slate-700 leading-relaxed">{note.content}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 italic">No notes recorded yet.</p>
                )}
              </div>
            </div>
          )}

          {/* Audit History Tab */}
          {activeTab === 'history' && (
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Lifecycle & Pipeline Status Transitions
              </h4>
              {lead.history && lead.history.length > 0 ? (
                <div className="space-y-3">
                  {lead.history.map((h) => (
                    <div key={h.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                      <div className="flex items-center justify-between text-slate-400 text-[10px]">
                        <span className="font-semibold text-brand-900">{h.changedByName}</span>
                        <span>{new Date(h.timestamp).toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex items-center gap-2 font-semibold">
                        <span className="text-slate-500 capitalize">{h.previousStatus.replace(/_/g, ' ')}</span>
                        <span>→</span>
                        <span className="text-accent-700 capitalize">{h.newStatus.replace(/_/g, ' ')}</span>
                      </div>
                      {h.reason && <p className="text-slate-500 text-[11px]">{h.reason}</p>}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400 italic">No previous status history.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
