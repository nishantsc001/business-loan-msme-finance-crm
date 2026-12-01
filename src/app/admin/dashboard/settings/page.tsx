'use client';

import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  MessageSquare, 
  Mail, 
  FileSpreadsheet, 
  Globe, 
  Building2, 
  ShieldCheck, 
  Save, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { SystemSettings } from '@/lib/types';

export default function SystemSettingsPage() {
  const [settings, setSettings] = useState<SystemSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetch('/api/admin/settings')
      .then(res => res.json())
      .then(json => {
        if (json.settings) setSettings(json.settings);
      })
      .finally(() => setLoading(false));
  }, []);

  const updateSettingField = (path: string, val: any) => {
    setSuccessMessage('');
    if (!settings) return;

    if (path.includes('.')) {
      const [parent, child] = path.split('.');
      setSettings({
        ...settings,
        [parent]: {
          ...(settings as any)[parent],
          [child]: val
        }
      });
    } else {
      setSettings({
        ...settings,
        [path]: val
      });
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setSuccessMessage('');

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      });
      const data = await res.json();
      if (data.settings) {
        setSettings(data.settings);
        setSuccessMessage('System configurations and integration settings updated successfully.');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading || !settings) {
    return <div className="text-center py-20 text-slate-400">Loading System Configurations...</div>;
  }

  return (
    <form onSubmit={handleSave} className="space-y-8 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-brand-900 tracking-tight">System & Integration Settings</h2>
          <p className="text-xs text-slate-500 mt-1">
            Configure external messaging APIs, marketing pixels, and statutory business identity for Pan-Bihar operations.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 rounded-xl bg-accent-600 hover:bg-accent-700 text-white font-bold text-xs flex items-center gap-2 shadow-md transition-colors"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving...' : 'Save Settings'}</span>
        </button>
      </div>

      {successMessage && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Integration 1: WhatsApp Business API */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-brand-900">WhatsApp Business API Integration</h3>
              <p className="text-xs text-slate-500">Instant applicant acknowledgement and status update delivery.</p>
            </div>
          </div>

          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
            settings.whatsappApi.enabled ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-500'
          }`}>
            {settings.whatsappApi.enabled ? 'Active' : 'Configuration Ready (Disabled)'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">API Provider</label>
            <select
              value={settings.whatsappApi.provider}
              onChange={(e) => updateSettingField('whatsappApi.provider', e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-white"
            >
              <option value="meta_cloud">Meta Cloud WhatsApp API</option>
              <option value="gupshup">Gupshup Enterprise</option>
              <option value="wati">Wati Platform</option>
              <option value="twilio">Twilio Messaging</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Pre-approved Template Name</label>
            <input
              type="text"
              value={settings.whatsappApi.templateName}
              onChange={(e) => updateSettingField('whatsappApi.templateName', e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200"
            />
          </div>

          <div className="flex items-center gap-2 pt-6">
            <input
              type="checkbox"
              id="waCheck"
              checked={settings.whatsappApi.enabled}
              onChange={(e) => updateSettingField('whatsappApi.enabled', e.target.checked)}
              className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
            />
            <label htmlFor="waCheck" className="font-bold text-slate-700">
              Enable automated WhatsApp notices
            </label>
          </div>
        </div>
      </div>

      {/* Integration 2: SMTP Email Settings */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-brand-900">Email SMTP Gateway</h3>
              <p className="text-xs text-slate-500">Sends admin lead notifications and applicant acknowledgement emails.</p>
            </div>
          </div>

          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
            settings.emailSmtp.enabled ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-500'
          }`}>
            {settings.emailSmtp.enabled ? 'Connected' : 'Ready (Requires SMTP credentials)'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">SMTP Host</label>
            <input
              type="text"
              value={settings.emailSmtp.host}
              onChange={(e) => updateSettingField('emailSmtp.host', e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Port</label>
            <input
              type="number"
              value={settings.emailSmtp.port}
              onChange={(e) => updateSettingField('emailSmtp.port', Number(e.target.value))}
              className="w-full p-2.5 rounded-xl border border-slate-200"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Sender Email Address</label>
            <input
              type="email"
              value={settings.emailSmtp.senderEmail}
              onChange={(e) => updateSettingField('emailSmtp.senderEmail', e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200"
            />
          </div>
        </div>
      </div>

      {/* Integration 3: Marketing Pixels */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-brand-900">Analytics & Tracking Pixels</h3>
            <p className="text-xs text-slate-500">Track paid search and social campaigns across Bihar.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Google Analytics Measurement ID (GA4)</label>
            <input
              type="text"
              placeholder="e.g. G-XXXXXXXXXX"
              value={settings.googleAnalyticsId || ''}
              onChange={(e) => updateSettingField('googleAnalyticsId', e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Meta Pixel ID (Facebook / Instagram)</label>
            <input
              type="text"
              placeholder="e.g. 102938475610293"
              value={settings.metaPixelId || ''}
              onChange={(e) => updateSettingField('metaPixelId', e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200"
            />
          </div>
        </div>
      </div>

      {/* Statutory & Headquarters Details */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="w-10 h-10 rounded-2xl bg-brand-50 text-brand-900 flex items-center justify-center font-bold">
            <Building2 className="w-5 h-5 text-accent-600" />
          </div>
          <div>
            <h3 className="text-base font-bold text-brand-900">Gaya Headquarters & Grievance Setup</h3>
            <p className="text-xs text-slate-500">Official business address and statutory compliance contacts.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="sm:col-span-2">
            <label className="block font-bold text-slate-700 mb-1">Headquarters Street Address</label>
            <input
              type="text"
              value={settings.headquartersAddress}
              onChange={(e) => updateSettingField('headquartersAddress', e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">City & State</label>
            <input
              type="text"
              value={`${settings.city}, ${settings.state}`}
              disabled
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-500"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Pincode</label>
            <input
              type="text"
              value={settings.pincode}
              onChange={(e) => updateSettingField('pincode', e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Official Helpline Phone</label>
            <input
              type="text"
              value={settings.primaryPhone}
              onChange={(e) => updateSettingField('primaryPhone', e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Official WhatsApp Number</label>
            <input
              type="text"
              value={settings.whatsappNumber}
              onChange={(e) => updateSettingField('whatsappNumber', e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Principal Grievance Officer Name</label>
            <input
              type="text"
              value={settings.grievanceOfficerName}
              onChange={(e) => updateSettingField('grievanceOfficerName', e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Grievance Redressal Email</label>
            <input
              type="email"
              value={settings.grievanceOfficerEmail}
              onChange={(e) => updateSettingField('grievanceOfficerEmail', e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
