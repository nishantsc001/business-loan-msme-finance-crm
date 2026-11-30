import React from 'react';
import { Metadata } from 'next';
import { ProductPageTemplate } from '@/components/ProductPageTemplate';
import { COMPANY_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: `Secured Business Loan in Bihar (Upto ₹1 Crore) | ${COMPANY_CONFIG.name}`,
  description: `Access high-value secured business loans up to ₹1 Crore with lower interest rates and extended tenures for manufacturers, mills, and enterprises in Bihar.`,
};

export default function SecuredBusinessLoanPage() {
  return (
    <ProductPageTemplate
      title="Secured Business Loan"
      badge="Lower ROI & Higher Quantum"
      heroHeadline="Secured Business Financing from ₹15 Lakh to ₹1 Crore"
      heroSubheadline="Leverage commercial, residential, or industrial assets to secure long-term capital at competitive interest rates for plant expansion, machinery setup, and enterprise scale."
      loanRange="₹15 Lakh to ₹1 Crore"
      indicativeRoi="Starting 10.75% p.a.*"
      tenureRange="24 to 84 Months"
      processingTime="10 to 14 Working Days"
      productTypeParam="secured_business_loan"
      image="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
      productExplanation={[
        "Secured business loans provide enterprises with substantially larger funding limits and lower interest rates by offering asset backing. In Bihar's manufacturing and agro-processing sectors—such as the flour and rice mills of Rohtas and Gaya or the cold storages of Nalanda—collateralized facilities are the gold standard for sustainable growth.",
        "Our team coordinates the legal documentation, valuation vetting, and lender compliance to ensure your property collateral qualifies smoothly with public and private partner banks."
      ]}
      bestSuitedFor={[
        "Rice mills, flour mills, and dal mills purchasing automated sorting machinery",
        "Cold storage facilities and agro-logistics warehouses",
        "Light engineering and packaging manufacturers in industrial estates",
        "Hospitality and commercial real estate entrepreneurs expanding capacity"
      ]}
      features={[
        "Substantially lower interest rates compared to unsecured facilities",
        "Longer repayment horizons up to 7 years (84 months) reducing monthly EMI",
        "Available as Term Loan, Dropline Overdraft, or Working Capital Cash Credit",
        "High Loan-to-Value (LTV) up to 65% - 75% on market property valuation",
        "Transparent legal and technical evaluation with institutional lenders"
      ]}
      eligibilityCriteria={[
        "Established enterprise operational for 3+ years with profitable financials",
        "Freehold residential, commercial, or sanctioned industrial property with clear chain of title",
        "Positive Net Worth and healthy Debt Service Coverage Ratio (DSCR)",
        "Property co-owners must agree to join as co-applicants",
        "Property must have updated municipal / panchayat tax receipts and mutation"
      ]}
      requiredDocuments={[
        {
          category: "Property Documents (Collateral)",
          items: ["Registered Sale Deed / Gift Deed / Conveyance Deed", "Chain deed history for past 13 to 30 years", "Sanctioned building map (if applicable)", "Latest Land Possession Certificate (LPC) / Mutation Receipt / Tax Slip"]
        },
        {
          category: "Audited Financials",
          items: ["Last 3 years audited Balance Sheet and Profit & Loss statement with CA seal", "Income Tax Returns for last 3 financial years"]
        },
        {
          category: "Banking",
          items: ["Last 12 months statements for all primary and secondary business current accounts"]
        }
      ]}
      faqs={[
        {
          question: "Can ancestral or joint family property be used as collateral?",
          answer: "Yes, provided all co-sharers whose names appear on the registered title deed and mutation records sign as co-borrowers or guarantors."
        },
        {
          question: "What types of property are accepted in Bihar?",
          answer: "Self-occupied residential houses, commercial buildings, retail shops, industrial plots in approved BIADA estates, and godowns with clear marketable titles are commonly accepted."
        }
      ]}
    />
  );
}
