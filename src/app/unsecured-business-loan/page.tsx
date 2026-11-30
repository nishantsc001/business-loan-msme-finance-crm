import React from 'react';
import { Metadata } from 'next';
import { ProductPageTemplate } from '@/components/ProductPageTemplate';
import { COMPANY_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: `Unsecured Business Loan in Bihar (No Collateral) | ${COMPANY_CONFIG.name}`,
  description: `Get unsecured business loan options from ₹10 lakh to ₹45 lakh in Bihar without pledging property or land. Fast approvals based on turnover & banking.`,
};

export default function UnsecuredBusinessLoanPage() {
  return (
    <ProductPageTemplate
      title="Unsecured Business Loan"
      badge="Zero Property Collateral"
      heroHeadline="Unsecured Business Loans from ₹10 Lakh to ₹50 Lakh"
      heroSubheadline="Fast working capital facilities without pledging land, residential, or commercial property collateral. Sanctioned based on your business cash flow and banking health."
      loanRange="₹10 Lakh to ₹50 Lakh"
      indicativeRoi="Starting 13.5% p.a.*"
      tenureRange="12 to 48 Months"
      processingTime="3 to 5 Working Days"
      productTypeParam="unsecured_business_loan"
      image="https://images.unsplash.com/photo-1556742049-0a67e5572293?auto=format&fit=crop&w=800&q=80"
      productExplanation={[
        "An unsecured business loan is an ideal capital facility for fast-moving traders, retailers, and distributors who do not wish to or cannot mortgage property collateral. Instead of asset backing, institutional underwriters evaluate the consistency of your monthly current account bank credits, your GST return velocity, and your bureau credit history.",
        "Through our DSA partnerships with leading private banks and top-tier NBFCs in Bihar, we help business owners present clean, structured credit files that accelerate institutional sanction without cumbersome physical asset valuations."
      ]}
      bestSuitedFor={[
        "Retailers & shopkeepers stocking inventory for peak seasons",
        "Pharmaceutical and FMCG distributors with fast receivable cycles",
        "Hardware, electrical, and building material wholesale traders",
        "Service providers, logistics intermediaries, and IT vendors"
      ]}
      features={[
        "100% collateral-free: No mortgage on house, land, or commercial shops",
        "Fast turnaround: 3 to 5 working days from complete document submission",
        "Minimal paperwork: Only banking, ITR, and GST filings required",
        "Flexible repayment tenures from 12 to 48 months",
        "Direct credit to your business current account"
      ]}
      eligibilityCriteria={[
        "Continuous business operations for at least 2 years in Bihar",
        "Annual GST turnover of ₹40 Lakh+ with consistent monthly returns",
        "Average Monthly Balance (AMB) maintained in primary current account",
        "No major cheque/ECS bounces in the last 6 months",
        "Clean CIBIL score (preferably 700+) with no written-off loan history"
      ]}
      requiredDocuments={[
        {
          category: "Business Proof & KYC",
          items: ["PAN Card of Business & Proprietor/Partners", "Aadhaar of Applicants", "GST Registration Certificate", "Udyam MSME Certificate"]
        },
        {
          category: "Bank Statements",
          items: ["Last 12 months full current account statements in official PDF format directly from internet banking"]
        },
        {
          category: "Tax Filings",
          items: ["Last 2 years Income Tax Returns with Computation", "Last 12 months GSTR-3B monthly challans"]
        }
      ]}
      faqs={[
        {
          question: "Why are interest rates on unsecured business loans higher than secured loans?",
          answer: "Because the lender assumes higher credit risk without property collateral. Interest rates generally range from 13.5% to 19.5% p.a. depending on your banking balance and turnover."
        },
        {
          question: "Can I prepay or foreclose an unsecured business loan early?",
          answer: "Yes, most institutional lenders permit foreclosure or part-prepayment after 6 to 12 months of timely EMI servicing, subject to the lender's prepayment policy."
        }
      ]}
    />
  );
}
