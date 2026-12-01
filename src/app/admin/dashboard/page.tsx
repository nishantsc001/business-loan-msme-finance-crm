import React from 'react';
import Link from 'next/link';
import { 
  Users2, 
  Sparkles, 
  FileCheck2, 
  Clock, 
  Send, 
  CheckCircle, 
  Banknote, 
  AlertTriangle,
  ArrowRight,
  Phone,
  MessageSquare,
  Building,
  MapPin
} from 'lucide-react';
import { getAllLeads, getAllFollowUps, getAllPartners, getAllEmployees } from '@/lib/db';
import { StatusBadge } from '@/components/StatusBadge';

export default async function AdminDashboardOverview() {
  const leads = await getAllLeads();
  const followups = await getAllFollowUps();
  const partners = await getAllPartners();
  const employees = await getAllEmployees();

  // Metrics computation
  const totalLeads = leads.length;
  const newLeads = leads.filter(l => l.status === 'new_lead').length;
  const qualifiedLeads = leads.filter(l => l.status === 'qualified').length;
  const docsPending = leads.filter(l => l.status === 'documents_pending').length;
  const submittedLender = leads.filter(l => l.status === 'submitted_to_lender' || l.status === 'under_review').length;
  const sanctioned = leads.filter(l => l.status === 'sanctioned').length;
  const disbursed = leads.filter(l => l.status === 'disbursed').length;
  const rejected = leads.filter(l => l.status === 'rejected' || l.status === 'not_eligible' || l.status === 'lost').length;

  const totalDemandLakhs = leads.reduce((acc, l) => acc + (l.requiredAmountLakhs || 0), 0);
  const totalDisbursedLakhs = leads.reduce((acc, l) => acc + (l.disbursedAmountLakhs || 0), 0);

  // Today's pending follow-ups
  const todayPendingFollowups = followups.filter(f => f.status === 'pending');

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="bg-brand-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold text-accent-400 uppercase tracking-wider block mb-1">
            Pan-Bihar Operations Executive Center
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Bihar Business Finance & MSME Pipeline
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Tracking commercial financing enquiries across all 38 districts of Bihar.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/dashboard/leads"
            className="px-5 py-2.5 rounded-xl bg-accent-600 hover:bg-accent-700 text-white font-bold text-xs shadow-md transition-colors flex items-center gap-2"
          >
            <span>View All Leads</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="/api/admin/leads?format=csv"
            download
            className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition-colors"
          >
            Export CSV
          </a>
        </div>
      </div>

      {/* Overview Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4">
        {/* Total Leads */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">Total Leads</span>
          <div className="text-2xl font-black text-brand-900">{totalLeads}</div>
          <span className="text-[11px] text-slate-500">Inbound inquiries</span>
        </div>

        {/* New Leads */}
        <div className="bg-white p-5 rounded-2xl border border-blue-200 bg-blue-50/20 shadow-sm space-y-1">
          <span className="text-blue-600 text-xs font-semibold uppercase tracking-wider block">New Leads</span>
          <div className="text-2xl font-black text-blue-700">{newLeads}</div>
          <span className="text-[11px] text-blue-500">Pending initial contact</span>
        </div>

        {/* Qualified Leads */}
        <div className="bg-white p-5 rounded-2xl border border-emerald-200 bg-emerald-50/20 shadow-sm space-y-1">
          <span className="text-emerald-600 text-xs font-semibold uppercase tracking-wider block">Qualified</span>
          <div className="text-2xl font-black text-emerald-700">{qualifiedLeads}</div>
          <span className="text-[11px] text-emerald-500">Passed basic criteria</span>
        </div>

        {/* Documents Pending */}
        <div className="bg-white p-5 rounded-2xl border border-amber-200 bg-amber-50/20 shadow-sm space-y-1">
          <span className="text-amber-600 text-xs font-semibold uppercase tracking-wider block">Docs Pending</span>
          <div className="text-2xl font-black text-amber-700">{docsPending}</div>
          <span className="text-[11px] text-amber-500">Awaiting GST/ITR</span>
        </div>

        {/* Submitted to Lender */}
        <div className="bg-white p-5 rounded-2xl border border-purple-200 bg-purple-50/20 shadow-sm space-y-1">
          <span className="text-purple-600 text-xs font-semibold uppercase tracking-wider block">With Lenders</span>
          <div className="text-2xl font-black text-purple-700">{submittedLender}</div>
          <span className="text-[11px] text-purple-500">In bank credit cell</span>
        </div>

        {/* Sanctioned */}
        <div className="bg-white p-5 rounded-2xl border border-green-200 bg-green-50/20 shadow-sm space-y-1">
          <span className="text-green-600 text-xs font-semibold uppercase tracking-wider block">Sanctioned</span>
          <div className="text-2xl font-black text-green-700">{sanctioned}</div>
          <span className="text-[11px] text-green-500">Approval letter issued</span>
        </div>

        {/* Disbursed */}
        <div className="bg-white p-5 rounded-2xl border border-emerald-300 bg-emerald-100/40 shadow-sm space-y-1">
          <span className="text-emerald-800 text-xs font-bold uppercase tracking-wider block">Disbursed</span>
          <div className="text-2xl font-black text-emerald-900">{disbursed}</div>
          <span className="text-[11px] text-emerald-700">₹{totalDisbursedLakhs}L disbursed</span>
        </div>

        {/* Rejected / Lost */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">Rejected / Lost</span>
          <div className="text-2xl font-black text-slate-600">{rejected}</div>
          <span className="text-[11px] text-slate-400">Ineligible or dropped</span>
        </div>

        {/* Total Loan Demand */}
        <div className="col-span-2 bg-gradient-to-br from-brand-950 to-brand-900 text-white p-5 rounded-2xl shadow-sm space-y-1">
          <span className="text-accent-400 text-xs font-semibold uppercase tracking-wider block">Total Pipeline Demand</span>
          <div className="text-2xl sm:text-3xl font-black text-white">₹{totalDemandLakhs} Lakhs</div>
          <span className="text-[11px] text-slate-300">Across all active inquiries</span>
        </div>
      </div>

      {/* Two Column Section: Recent Leads & Urgent Follow-ups */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Inbound Leads Table (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-brand-900">Recent Loan Enquiries</h3>
              <p className="text-xs text-slate-400">Incoming loan requests from businesses across Bihar.</p>
            </div>
            <Link
              href="/admin/dashboard/leads"
              className="text-xs font-bold text-accent-700 hover:text-accent-800 flex items-center gap-1"
            >
              <span>Manage All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-100">
                <tr>
                  <th className="py-3.5 px-4">Lead ID</th>
                  <th className="py-3.5 px-4">Customer & Business</th>
                  <th className="py-3.5 px-4">District</th>
                  <th className="py-3.5 px-4">Amount</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Assigned To</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {leads.slice(0, 5).map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-brand-900">{lead.id}</td>
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-slate-900 block">{lead.fullName}</span>
                      <span className="text-slate-400 text-[11px]">{lead.businessName}</span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 font-medium">{lead.district.split(' ')[0]}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-900">₹{lead.requiredAmountLakhs}L</td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={lead.status} />
                    </td>
                    <td className="py-3.5 px-4 text-slate-500 font-medium">
                      {lead.assignedEmployeeName || 'Unassigned'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Pending Follow-ups */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-base font-bold text-brand-900 flex items-center gap-2">
                <Clock className="w-4 h-4 text-accent-600" />
                <span>Today&apos;s Follow-ups</span>
              </h3>
              <span className="bg-accent-50 text-accent-700 text-xs font-bold px-2.5 py-0.5 rounded-full">
                {todayPendingFollowups.length} Tasks
              </span>
            </div>

            <div className="space-y-3 mt-4">
              {todayPendingFollowups.slice(0, 4).map((fu) => (
                <div key={fu.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2">
                  <div className="flex items-center justify-between font-bold text-slate-900">
                    <span>{fu.customerName}</span>
                    <span className="text-slate-400 font-mono text-[11px]">{fu.scheduledTime}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-snug line-clamp-2">
                    {fu.notes}
                  </p>
                  <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Assigned: {fu.assignedToName}</span>
                    <a
                      href={`tel:${fu.customerPhone}`}
                      className="text-accent-700 font-semibold hover:underline flex items-center gap-1"
                    >
                      <Phone className="w-3 h-3" /> Call
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Link
            href="/admin/dashboard/followups"
            className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold text-center block transition-colors mt-4"
          >
            Open Follow-up Manager →
          </Link>
        </div>
      </div>
    </div>
  );
}
