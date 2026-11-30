'use client';

import React, { useState, useEffect } from 'react';
import { 
  CalendarCheck2, 
  Clock, 
  Phone, 
  MessageSquare, 
  CheckCircle2, 
  AlertCircle, 
  Plus, 
  User, 
  Building2,
  Calendar,
  X
} from 'lucide-react';
import { LeadFollowUp, Employee } from '@/lib/types';

export default function FollowupsPage() {
  const [followups, setFollowups] = useState<LeadFollowUp[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [activeTab, setActiveTab] = useState<'today' | 'upcoming' | 'overdue' | 'completed'>('today');
  const [loading, setLoading] = useState(true);

  // New follow-up modal
  const [showModal, setShowModal] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('11:00');
  const [assignedToId, setAssignedToId] = useState('');
  const [notes, setNotes] = useState('');

  const fetchFollowups = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/followups');
      const data = await res.json();
      if (data.followups) setFollowups(data.followups);

      const empRes = await fetch('/api/admin/employees');
      const empData = await empRes.json();
      if (empData.employees) {
        setEmployees(empData.employees);
        if (empData.employees[0]) setAssignedToId(empData.employees[0].id);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFollowups();
  }, []);

  const todayStr = new Date().toISOString().split('T')[0];

  const categorized = {
    today: followups.filter(f => f.status === 'pending' && f.scheduledDate === todayStr),
    upcoming: followups.filter(f => f.status === 'pending' && f.scheduledDate > todayStr),
    overdue: followups.filter(f => f.status === 'pending' && f.scheduledDate < todayStr),
    completed: followups.filter(f => f.status === 'completed')
  };

  const handleStatusUpdate = async (id: string, newStatus: 'completed' | 'cancelled') => {
    const outcome = prompt('Enter follow-up outcome or remarks:', 'Spoke with customer; requested ITR file.');
    if (outcome === null) return;

    try {
      const res = await fetch('/api/admin/followups', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus, outcome })
      });
      const data = await res.json();
      if (data.followup) {
        setFollowups(prev => prev.map(f => f.id === id ? data.followup : f));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateFollowup = async (e: React.FormEvent) => {
    e.preventDefault();
    const emp = employees.find(e => e.id === assignedToId);

    try {
      const res = await fetch('/api/admin/followups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadId: 'MANUAL',
          customerName,
          customerPhone,
          businessName,
          scheduledDate,
          scheduledTime,
          assignedToId,
          assignedToName: emp?.name || 'Assigned Staff',
          notes,
          status: 'pending'
        })
      });
      const data = await res.json();
      if (data.followup) {
        setFollowups(prev => [data.followup, ...prev]);
        setShowModal(false);
        setCustomerName('');
        setCustomerPhone('');
        setBusinessName('');
        setNotes('');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-brand-900 tracking-tight">Customer Follow-up Manager</h2>
          <p className="text-xs text-slate-500 mt-1">
            Ensure no MSME borrower query or document request is delayed or dropped.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 rounded-xl bg-accent-600 hover:bg-accent-700 text-white font-bold text-xs flex items-center gap-2 shadow-md transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Schedule New Follow-up</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'today', label: "Today's Follow-ups", count: categorized.today.length, color: 'text-brand-900 border-brand-900' },
          { id: 'upcoming', label: 'Upcoming Tasks', count: categorized.upcoming.length, color: 'text-blue-700 border-blue-700' },
          { id: 'overdue', label: 'Overdue Pending', count: categorized.overdue.length, color: 'text-amber-700 border-amber-700' },
          { id: 'completed', label: 'Completed', count: categorized.completed.length, color: 'text-emerald-700 border-emerald-700' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === tab.id
                ? 'bg-brand-900 text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <span>{tab.label}</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] ${activeTab === tab.id ? 'bg-accent-500 text-white font-bold' : 'bg-slate-100 text-slate-700'}`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Follow-up Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {categorized[activeTab].length > 0 ? (
          categorized[activeTab].map((fu) => (
            <div
              key={fu.id}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-400 font-semibold">{fu.id}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-mono text-xs font-bold flex items-center gap-1">
                    <Clock className="w-3 h-3 text-accent-600" />
                    {fu.scheduledTime}
                  </span>
                </div>

                <div>
                  <h4 className="font-bold text-brand-900 text-base">{fu.customerName}</h4>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    <span>{fu.businessName}</span>
                  </p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-700 leading-relaxed border border-slate-100">
                  <span className="font-bold text-slate-400 block text-[10px] uppercase mb-0.5">Task Objective:</span>
                  {fu.notes}
                </div>

                {fu.outcome && (
                  <div className="p-2.5 bg-emerald-50 rounded-xl text-[11px] text-emerald-800 border border-emerald-100">
                    <span className="font-bold block text-[10px] uppercase">Outcome:</span>
                    {fu.outcome}
                  </div>
                )}
              </div>

              {/* Bottom Actions */}
              <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Assigned to: <strong className="text-slate-700">{fu.assignedToName}</strong></span>
                  <span>Date: {fu.scheduledDate}</span>
                </div>

                {fu.status === 'pending' ? (
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    <a
                      href={`tel:${fu.customerPhone}`}
                      className="py-1.5 px-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-center font-semibold flex items-center justify-center gap-1 transition-colors"
                    >
                      <Phone className="w-3 h-3 text-accent-600" /> Call
                    </a>
                    <a
                      href={`https://wa.me/91${fu.customerPhone}`}
                      target="_blank"
                      rel="noreferrer"
                      className="py-1.5 px-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-center font-semibold flex items-center justify-center gap-1 transition-colors"
                    >
                      <MessageSquare className="w-3 h-3 text-emerald-600" /> WhatsApp
                    </a>
                    <button
                      onClick={() => handleStatusUpdate(fu.id, 'completed')}
                      className="py-1.5 px-2 rounded-lg bg-brand-900 hover:bg-brand-800 text-white text-center font-semibold flex items-center justify-center gap-1 transition-colors"
                    >
                      <CheckCircle2 className="w-3 h-3 text-accent-400" /> Done
                    </button>
                  </div>
                ) : (
                  <div className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-16 text-center bg-white rounded-3xl border border-slate-200 text-slate-400 text-xs">
            No follow-ups recorded in this category.
          </div>
        )}
      </div>

      {/* New Follow-up Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-brand-900 text-base">Schedule Customer Follow-up</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateFollowup} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Customer Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rameshwar Prasad Gupta"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Mobile Number *</label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  placeholder="94312XXXXX"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Business Name</label>
                <input
                  type="text"
                  placeholder="e.g. Maa Durga Modern Agro Mills"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Date *</label>
                  <input
                    type="date"
                    required
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Time</label>
                  <input
                    type="time"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Assign to Executive</label>
                <select
                  value={assignedToId}
                  onChange={(e) => setAssignedToId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-white"
                >
                  {employees.map(emp => (
                    <option key={emp.id} value={emp.id}>{emp.name} ({emp.role})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Task Remarks / Discussion Topic *</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Reason for call or document follow-up..."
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
                  Schedule Follow-up Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
