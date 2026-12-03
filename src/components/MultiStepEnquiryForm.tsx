'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  User, 
  Building2, 
  Banknote, 
  FileSpreadsheet, 
  ShieldCheck, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  AlertCircle, 
  MapPin, 
  Lock,
  Phone,
  Mail,
  Loader2 
} from 'lucide-react';
import { BIHAR_DISTRICTS, BUSINESS_TYPES } from '@/lib/bihar-data';
import { LoanProductType, BusinessConstitution } from '@/lib/types';
import { useLanguage } from './LanguageContext';

export function MultiStepEnquiryForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isHi } = useLanguage();

  // Current active step (1 to 5)
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Personal Details
    fullName: '',
    mobile: '',
    email: '',
    district: 'Gaya (Headquarters)',
    city: '',
    preferredContactMethod: 'phone' as 'phone' | 'whatsapp' | 'email',

    // Step 2: Business Details
    businessName: '',
    businessType: 'Retail Trade (Kirana, Clothing, Electronics, Hardware)',
    constitution: 'proprietorship' as BusinessConstitution,
    businessVintageYears: 3,
    gstStatus: 'registered' as 'registered' | 'unregistered' | 'composition',
    annualTurnoverLakhs: 45,
    monthlyTurnoverLakhs: 3.8,
    pincode: '',

    // Step 3: Loan Requirements
    loanProduct: 'unsecured_business_loan' as LoanProductType,
    requiredAmountLakhs: 25,
    loanPurpose: 'Working capital & bulk inventory procurement',
    preferredTenureMonths: 36,
    existingLoans: false,
    existingMonthlyEmi: 0,

    // Step 4: Financial Profile
    itrAvailability: '2_years' as '3_years' | '2_years' | '1_year' | 'not_filed',
    gstReturnsAvailability: 'regular' as 'regular' | 'nil_returns' | 'not_applicable',
    bankStatementAvailability: '12_months' as '12_months' | '6_months' | 'less_than_6_months',
    approxCibilScore: '700 - 750',
    propertyCollateralAvailable: false,
    propertyType: 'residential' as 'residential' | 'commercial' | 'industrial' | 'none',
    approxPropertyMarketValueLakhs: 50,

    // Step 5: Consent (Unselected by default)
    consentContact: false,
    consentShareWithLenders: false,

    // Tracking
    utmSource: '',
    utmMedium: '',
    utmCampaign: '',
    referralCode: '',
    landingPage: '/apply'
  });

  // Pre-fill from URL params if present (e.g. from EMI calculator or product page)
  useEffect(() => {
    const productParam = searchParams.get('product');
    const amountParam = searchParams.get('amount');
    const tenureParam = searchParams.get('tenure');
    const utmSource = searchParams.get('utm_source') || '';
    const utmMedium = searchParams.get('utm_medium') || '';
    const utmCampaign = searchParams.get('utm_campaign') || '';
    const refCode = searchParams.get('ref') || '';

    setFormData(prev => ({
      ...prev,
      loanProduct: (productParam as LoanProductType) || prev.loanProduct,
      requiredAmountLakhs: amountParam ? Number(amountParam) : prev.requiredAmountLakhs,
      preferredTenureMonths: tenureParam ? Number(tenureParam) : prev.preferredTenureMonths,
      utmSource,
      utmMedium,
      utmCampaign,
      referralCode: refCode
    }));
  }, [searchParams]);

  const updateField = (field: string, value: any) => {
    setErrorMessage('');
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Step Validation
  const validateStep = (step: number): boolean => {
    setErrorMessage('');

    if (step === 1) {
      if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
        setErrorMessage('Please enter your full name as per PAN card.');
        return false;
      }
      const digits = formData.mobile.replace(/\D/g, '');
      if (digits.length !== 10) {
        setErrorMessage('Please enter a valid 10-digit mobile number.');
        return false;
      }
      if (!formData.district) {
        setErrorMessage('Please select your business district in Bihar.');
        return false;
      }
      return true;
    }

    if (step === 2) {
      if (!formData.businessName.trim() || formData.businessName.trim().length < 2) {
        setErrorMessage('Please enter your registered trade name or firm name.');
        return false;
      }
      if (formData.annualTurnoverLakhs <= 0) {
        setErrorMessage('Please indicate approximate annual business turnover.');
        return false;
      }
      return true;
    }

    if (step === 3) {
      if (formData.requiredAmountLakhs < 10 || formData.requiredAmountLakhs > 100) {
        setErrorMessage('Loan amount must be between ₹10 Lakh and ₹1 Crore.');
        return false;
      }
      return true;
    }

    if (step === 4) {
      return true;
    }

    if (step === 5) {
      if (!formData.consentContact) {
        setErrorMessage('You must give consent allowing us to contact you regarding this enquiry.');
        return false;
      }
      if (!formData.consentShareWithLenders) {
        setErrorMessage('You must consent to sharing application details with associated lenders for evaluation.');
        return false;
      }
      return true;
    }

    return true;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(5, prev + 1));
      window.scrollTo({ top: 100, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setErrorMessage('');
    setCurrentStep(prev => Math.max(1, prev - 1));
    window.scrollTo({ top: 100, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(5)) return;

    setSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit enquiry.');
      }

      // Success redirect
      router.push(`/apply/success?id=${data.leadId}&name=${encodeURIComponent(formData.fullName)}&amount=${formData.requiredAmountLakhs}&product=${encodeURIComponent(formData.loanProduct)}`);
    } catch (err: any) {
      console.error('Submission error:', err);
      setErrorMessage(err.message || 'Something went wrong while submitting. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden max-w-3xl mx-auto">
      {/* Progress Header */}
      <div className="bg-brand-950 text-white p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="text-xs font-bold text-accent-400 uppercase tracking-wider">
            {isHi ? `चरण ${currentStep} / 5` : `Step ${currentStep} of 5`}
          </span>
          <span className="text-xs text-slate-300 font-medium">
            {currentStep === 1 && (isHi ? "व्यक्तिगत एवं संपर्क जानकारी" : "Personal & Contact Information")}
            {currentStep === 2 && (isHi ? "व्यापार एवं उद्यम विवरण" : "Business & Enterprise Profile")}
            {currentStep === 3 && (isHi ? "लोन आवश्यकता (₹10L - ₹1 करोड़)" : "Loan Requirements (₹10L - ₹1 Crore)")}
            {currentStep === 4 && (isHi ? "वित्तीय स्थिति एवं प्रॉपर्टी" : "Financial Profile & Collateral")}
            {currentStep === 5 && (isHi ? "सहमति एवं सत्यापन" : "Consent & Compliance Verification")}
          </span>
        </div>

        {/* 5-step progress pill indicators */}
        <div className="grid grid-cols-5 gap-2">
          {[1, 2, 3, 4, 5].map((step) => {
            const isCompleted = currentStep > step;
            const isCurrent = currentStep === step;
            return (
              <div
                key={step}
                className={`h-2 rounded-full transition-all duration-300 ${
                  isCompleted ? 'bg-accent-500' : isCurrent ? 'bg-white' : 'bg-brand-800'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Form Content */}
      <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-6">
        {errorMessage && (
          <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-start gap-3 animate-in fade-in">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* STEP 1: PERSONAL DETAILS */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold text-brand-900">Applicant Contact Information</h3>
              <p className="text-xs text-slate-500 mt-1">
                Details of the primary business proprietor, managing partner, or director.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Full Name (as per PAN Card) *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rameshwar Prasad Gupta"
                    value={formData.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-900 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Mobile Number *
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-2.5 text-sm font-semibold text-slate-400">+91</span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="94312XXXXX"
                    value={formData.mobile}
                    onChange={(e) => updateField('mobile', e.target.value.replace(/\D/g, ''))}
                    className="w-full pl-12 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-900 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    placeholder="name@business.com"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-900 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  District in Bihar *
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                  <select
                    value={formData.district}
                    onChange={(e) => updateField('district', e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-900 text-sm bg-white"
                  >
                    {BIHAR_DISTRICTS.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name} ({d.division} Div.)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  City / Town / Mandi Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Bodh Gaya / Sherghati"
                  value={formData.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-900 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Preferred Contact Channel
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {(['phone', 'whatsapp', 'email'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => updateField('preferredContactMethod', method)}
                      className={`py-2 px-3 rounded-xl border text-xs font-semibold capitalize transition-colors ${
                        formData.preferredContactMethod === method
                          ? 'border-brand-900 bg-brand-50 text-brand-900'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: BUSINESS DETAILS */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold text-brand-900">Enterprise & Commercial Profile</h3>
              <p className="text-xs text-slate-500 mt-1">
                Tell us about your business operations, constitution, and turnover.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Business / Legal Trade Name *
                </label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maa Durga Modern Agro Mills"
                    value={formData.businessName}
                    onChange={(e) => updateField('businessName', e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-900 text-sm"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Industry / Business Nature
                </label>
                <select
                  value={formData.businessType}
                  onChange={(e) => updateField('businessType', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-900 text-sm bg-white"
                >
                  {BUSINESS_TYPES.map((bt) => (
                    <option key={bt} value={bt}>
                      {bt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Legal Constitution
                </label>
                <select
                  value={formData.constitution}
                  onChange={(e) => updateField('constitution', e.target.value as BusinessConstitution)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-900 text-sm bg-white"
                >
                  <option value="proprietorship">Sole Proprietorship</option>
                  <option value="partnership">Partnership Firm</option>
                  <option value="llp">Limited Liability Partnership (LLP)</option>
                  <option value="private_limited">Private Limited Company</option>
                  <option value="one_person_company">One Person Company (OPC)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Business Vintage (Years in Operation)
                </label>
                <select
                  value={formData.businessVintageYears}
                  onChange={(e) => updateField('businessVintageYears', Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-900 text-sm bg-white"
                >
                  <option value={1}>1 Year (Newer)</option>
                  <option value={2}>2 Years</option>
                  <option value={3}>3 Years</option>
                  <option value={5}>4 - 5 Years</option>
                  <option value={8}>5+ Years (Established)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  GST Registration Status
                </label>
                <select
                  value={formData.gstStatus}
                  onChange={(e) => updateField('gstStatus', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-900 text-sm bg-white"
                >
                  <option value="registered">Regular GST Registered</option>
                  <option value="composition">GST Composition Scheme</option>
                  <option value="unregistered">Not GST Registered</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Approx. Annual Turnover (₹ Lakhs) *
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min={5}
                    max={2000}
                    value={formData.annualTurnoverLakhs}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      updateField('annualTurnoverLakhs', val);
                      updateField('monthlyTurnoverLakhs', Math.round((val / 12) * 10) / 10);
                    }}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-900 text-sm"
                  />
                  <span className="absolute right-3.5 top-2.5 text-xs text-slate-400 font-semibold">Lakhs / Yr</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Business Premises Pincode
                </label>
                <input
                  type="text"
                  maxLength={6}
                  placeholder="823001"
                  value={formData.pincode}
                  onChange={(e) => updateField('pincode', e.target.value.replace(/\D/g, ''))}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-900 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Est. Monthly Bank Credit Turnover
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step={0.5}
                    value={formData.monthlyTurnoverLakhs}
                    onChange={(e) => updateField('monthlyTurnoverLakhs', Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-900 text-sm"
                  />
                  <span className="absolute right-3.5 top-2.5 text-xs text-slate-400 font-semibold">Lakhs / Mo</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: LOAN REQUIREMENTS */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold text-brand-900">Loan Facility Details</h3>
              <p className="text-xs text-slate-500 mt-1">
                Select your desired borrowing amount and tenure within our ₹10L - ₹1 Crore range.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Desired Financing Product *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { id: 'unsecured_business_loan', label: 'Unsecured Business Loan', desc: 'No property collateral' },
                    { id: 'secured_business_loan', label: 'Secured Business Loan', desc: 'Asset-backed lower ROI' },
                    { id: 'msme_loan', label: 'MSME Business Loan', desc: 'Priority sector Udyam aligned' },
                    { id: 'loan_against_property', label: 'Loan Against Property (LAP)', desc: 'Lowest EMI up to 10 years' }
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => updateField('loanProduct', p.id as LoanProductType)}
                      className={`p-3.5 rounded-2xl border text-left transition-all ${
                        formData.loanProduct === p.id
                          ? 'border-accent-600 bg-accent-50/50 ring-1 ring-accent-600'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <span className="block text-sm font-bold text-brand-900">{p.label}</span>
                      <span className="text-xs text-slate-500">{p.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Required Loan Amount (₹10 Lakh - ₹1 Crore) *
                  </label>
                  <span className="text-base font-extrabold text-accent-700 bg-accent-50 px-3 py-0.5 rounded-xl">
                    {formData.requiredAmountLakhs >= 100 ? '₹1 Crore' : `₹${formData.requiredAmountLakhs} Lakh`}
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  step={1}
                  value={formData.requiredAmountLakhs}
                  onChange={(e) => updateField('requiredAmountLakhs', Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>₹10 Lakh</span>
                  <span>₹50 Lakh</span>
                  <span>₹1 Crore</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Primary Loan Purpose
                  </label>
                  <select
                    value={formData.loanPurpose}
                    onChange={(e) => updateField('loanPurpose', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-900 text-sm bg-white"
                  >
                    <option value="Working capital & bulk inventory procurement">Working Capital & Bulk Inventory</option>
                    <option value="Machinery purchase & equipment upgrade">Machinery Purchase & Equipment Upgrade</option>
                    <option value="Business premises expansion / renovation">Premises Expansion / Renovation</option>
                    <option value="Consolidating existing high-cost short-term loans">Consolidating Existing Debt</option>
                    <option value="Seasonal trade contract fulfillment">Seasonal Trade Contract Fulfillment</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Preferred Tenure (Months)
                  </label>
                  <select
                    value={formData.preferredTenureMonths}
                    onChange={(e) => updateField('preferredTenureMonths', Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-900 text-sm bg-white"
                  >
                    <option value={12}>12 Months (1 Year)</option>
                    <option value={24}>24 Months (2 Years)</option>
                    <option value={36}>36 Months (3 Years)</option>
                    <option value={48}>48 Months (4 Years)</option>
                    <option value={60}>60 Months (5 Years)</option>
                  </select>
                </div>
              </div>

              {/* Existing Loans Checkbox */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="existingLoans"
                    checked={formData.existingLoans}
                    onChange={(e) => updateField('existingLoans', e.target.checked)}
                    className="w-4 h-4 rounded text-brand-900 focus:ring-brand-900"
                  />
                  <label htmlFor="existingLoans" className="text-xs font-bold text-slate-700">
                    Does the enterprise currently have active business loans or CC/OD limits?
                  </label>
                </div>

                {formData.existingLoans && (
                  <div className="pt-2">
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Approximate total existing monthly EMI outgo (₹):
                    </label>
                    <input
                      type="number"
                      placeholder="e.g. 35000"
                      value={formData.existingMonthlyEmi || ''}
                      onChange={(e) => updateField('existingMonthlyEmi', Number(e.target.value))}
                      className="w-full sm:w-60 px-4 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: FINANCIAL PROFILE */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold text-brand-900">Financial Readiness & Banking</h3>
              <p className="text-xs text-slate-500 mt-1">
                Having documents ready speeds up institutional lender review.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Income Tax Returns (ITR) Available
                </label>
                <select
                  value={formData.itrAvailability}
                  onChange={(e) => updateField('itrAvailability', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-900 text-sm bg-white"
                >
                  <option value="3_years">Filed for last 3 years</option>
                  <option value="2_years">Filed for last 2 years</option>
                  <option value="1_year">Filed for last 1 year only</option>
                  <option value="not_filed">Not filed / Nil</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Business Current Account Statement
                </label>
                <select
                  value={formData.bankStatementAvailability}
                  onChange={(e) => updateField('bankStatementAvailability', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-900 text-sm bg-white"
                >
                  <option value="12_months">12 Months PDF statements available</option>
                  <option value="6_months">6 Months statements available</option>
                  <option value="less_than_6_months">Less than 6 months</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  GST Returns Status
                </label>
                <select
                  value={formData.gstReturnsAvailability}
                  onChange={(e) => updateField('gstReturnsAvailability', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-900 text-sm bg-white"
                >
                  <option value="regular">Regular 3B & GSTR-1 filings</option>
                  <option value="nil_returns">Filing Nil Returns</option>
                  <option value="not_applicable">Not applicable</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Approx. Promoter CIBIL Score (Optional)
                </label>
                <select
                  value={formData.approxCibilScore}
                  onChange={(e) => updateField('approxCibilScore', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-900 text-sm bg-white"
                >
                  <option value="750+">750+ (Excellent)</option>
                  <option value="700 - 750">700 - 750 (Good)</option>
                  <option value="650 - 700">650 - 700 (Average)</option>
                  <option value="Below 650">Below 650 (Has delays)</option>
                  <option value="Not sure">Not sure / Never checked</option>
                </select>
              </div>

              {/* Property Collateral Option */}
              <div className="sm:col-span-2 p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="propertyCollateralAvailable"
                    checked={formData.propertyCollateralAvailable}
                    onChange={(e) => updateField('propertyCollateralAvailable', e.target.checked)}
                    className="w-4 h-4 rounded text-brand-900 focus:ring-brand-900"
                  />
                  <label htmlFor="propertyCollateralAvailable" className="text-xs font-bold text-slate-700">
                    Do you have self-owned residential or commercial property in Bihar for collateral? (Optional, lowers interest rate)
                  </label>
                </div>

                {formData.propertyCollateralAvailable && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Property Classification
                      </label>
                      <select
                        value={formData.propertyType}
                        onChange={(e) => updateField('propertyType', e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                      >
                        <option value="residential">Residential House / Plot</option>
                        <option value="commercial">Commercial Building / Shop / Godown</option>
                        <option value="industrial">Industrial Mill Premises / Factory</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Approx. Market Value (₹ Lakhs)
                      </label>
                      <input
                        type="number"
                        placeholder="e.g. 75"
                        value={formData.approxPropertyMarketValueLakhs || ''}
                        onChange={(e) => updateField('approxPropertyMarketValueLakhs', Number(e.target.value))}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: CONSENT & COMPLIANCE */}
        {currentStep === 5 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold text-brand-900">
                {isHi ? 'आवेदन सहमति एवं प्रकटीकरण' : 'Application Consent & Disclosure'}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {isHi
                  ? 'कृपया वैधानिक नियम पढ़ें और अपनी सहमति की पुष्टि करें।'
                  : 'Please review statutory intermediary terms and confirm your consent.'}
              </p>
            </div>

            {/* Summary Review Card */}
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-2.5">
              <span className="font-bold text-brand-900 block text-sm">
                {isHi ? 'आवेदन सारांश:' : 'Application Summary:'}
              </span>
              <div className="grid grid-cols-2 gap-2 text-slate-600">
                <div>
                  <span className="text-slate-400 block">{isHi ? 'आवेदक:' : 'Applicant:'}</span>
                  <span className="font-semibold text-slate-800">{formData.fullName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">{isHi ? 'व्यापार का नाम:' : 'Business:'}</span>
                  <span className="font-semibold text-slate-800">{formData.businessName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">{isHi ? 'जिला:' : 'District:'}</span>
                  <span className="font-semibold text-slate-800">{formData.district}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">{isHi ? 'आवश्यक लोन राशि:' : 'Required Funding:'}</span>
                  <span className="font-bold text-accent-700">
                    {formData.requiredAmountLakhs >= 100 ? (isHi ? '₹1 करोड़' : '₹1 Crore') : `₹${formData.requiredAmountLakhs} ${isHi ? 'लाख' : 'Lakhs'}`}
                  </span>
                </div>
              </div>
            </div>

            {/* Consent Checkboxes - Unselected by default */}
            <div className="space-y-4 pt-2">
              <label className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  required
                  checked={formData.consentContact}
                  onChange={(e) => updateField('consentContact', e.target.checked)}
                  className="w-4 h-4 mt-0.5 rounded text-accent-600 focus:ring-accent-500 shrink-0"
                />
                <span className="text-xs text-slate-700 leading-relaxed">
                  {isHi
                    ? 'मैं प्रगति बिज़नेस फाइनेंस और उसके प्रतिनिधियों को इस बिज़नेस लोन पूछताछ के संबंध में फोन, व्हाट्सएप, SMS या ईमेल द्वारा संपर्क करने की अनुमति देता/देती हूँ। (अनिवार्य)'
                    : (
                      <>
                        I hereby authorize <strong>Pragati Business Finance</strong> and its representatives to contact me via Phone, WhatsApp, SMS, or Email regarding this commercial business loan enquiry. (Required)
                      </>
                    )}
                </span>
              </label>

              <label className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  required
                  checked={formData.consentShareWithLenders}
                  onChange={(e) => updateField('consentShareWithLenders', e.target.checked)}
                  className="w-4 h-4 mt-0.5 rounded text-accent-600 focus:ring-accent-500 shrink-0"
                />
                <span className="text-xs text-slate-700 leading-relaxed">
                  {isHi
                    ? 'मैं अपनी व्यावसायिक और वित्तीय जानकारी केवल लोन पात्रता मूल्यांकन के लिए सहयोगी RBI-पंजीकृत बैंकों और NBFCs के साथ साझा करने की अनुमति देता/देती हूँ। मैं समझता हूँ कि प्रगति बिज़नेस फाइनेंस एक DSA मध्यस्थ है और प्रत्यक्ष ऋणदाता नहीं है। (अनिवार्य)'
                    : 'I grant permission to share my submitted business and financial information with associated RBI-regulated Banks and NBFCs exclusively for evaluating my credit eligibility. I understand Pragati Business Finance is a DSA intermediary and not a direct lender. (Required)'}
                </span>
              </label>
            </div>

            {/* Anti-fraud & Security Warning Notice */}
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-amber-950">
                <Lock className="w-4 h-4 text-amber-600" />
                <span>
                  {isHi ? 'सुरक्षा सूचना: हम कभी भी संवेदनशील जानकारी नहीं मांगते' : 'Security Notice: We Never Ask for Sensitive Credentials'}
                </span>
              </div>
              <p className="leading-relaxed text-[11px] text-amber-800">
                {isHi
                  ? 'हम कभी भी इंटरनेट बैंकिंग पासवर्ड, ATM पिन या बैंक OTP नहीं मांगते हैं। लोन प्रोसेसिंग के नाम पर कोई अग्रिम नकद शुल्क नहीं लिया जाता।'
                  : 'We will NEVER request your internet banking passwords, ATM PINs, or bank verification OTPs. We do NOT collect advance fees or cash deposits for loan processing.'}
              </p>
            </div>
          </div>
        )}

        {/* Buttons Row */}
        <div className="pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              disabled={submitting}
              className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{isHi ? 'पिछला' : 'Back'}</span>
            </button>
          ) : (
            <div />
          )}

          {currentStep < 5 ? (
            <button
              type="button"
              onClick={handleNext}
              className="px-7 py-3 rounded-xl bg-brand-900 hover:bg-brand-800 text-white text-xs font-bold flex items-center gap-2 shadow-md transition-all hover:-translate-y-0.5"
            >
              <span>{isHi ? `चरण ${currentStep + 1} पर आगे बढ़ें` : `Continue to Step ${currentStep + 1}`}</span>
              <ArrowRight className="w-4 h-4 text-accent-400" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting || !formData.consentContact || !formData.consentShareWithLenders}
              className="px-8 py-3.5 rounded-xl bg-accent-600 hover:bg-accent-500 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-accent-600/30 transition-all hover:-translate-y-0.5"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{isHi ? 'आवेदन सबमिट हो रहा है...' : 'Submitting Application...'}</span>
                </>
              ) : (
                <>
                  <span>{isHi ? 'बिज़नेस लोन आवेदन सबमिट करें' : 'Submit Business Loan Enquiry'}</span>
                  <Check className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
