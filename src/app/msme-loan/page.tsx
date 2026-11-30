import React from 'react';
import { Metadata } from 'next';
import { ProductPageTemplate } from '@/components/ProductPageTemplate';
import { COMPANY_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: `MSME Business Loans in Bihar (₹10L - ₹1 Crore) | ${COMPANY_CONFIG.name}`,
  description: `Facilitating MSME loans from ₹10 lakh to ₹1 Crore for Udyam-registered enterprises, small manufacturing units, and service businesses across Bihar.`,
};

export default function MsmeLoanPage() {
  return (
    <ProductPageTemplate
      title="MSME Business Loan"
      badge="Priority Sector Credit Support"
      heroHeadline="MSME Business Financing from ₹10 Lakh to ₹1 Crore"
      heroSubheadline="Specialized credit solutions for Udyam-registered micro, small, and medium enterprises in Bihar. Leverage priority sector lending norms for competitive working capital and machinery loans."
      loanRange="₹10 Lakh to ₹1 Crore"
      indicativeRoi="Starting 11.25% p.a.*"
      tenureRange="12 to 60 Months"
      processingTime="5 to 8 Working Days"
      productTypeParam="msme_loan"
      image="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      productExplanation={[
        "The micro, small, and medium enterprise (MSME) sector is the backbone of Bihar's economic resilience. From handloom clusters in Bhagalpur to food packaging in Hajipur, local manufacturing and service enterprises drive local employment.",
        "Under Reserve Bank of India (RBI) priority sector guidelines, institutional banks are mandated to allocate dedicated credit quotas to qualified MSMEs. Our team in Gaya helps you align your Udyam registration, GST files, and project reports so institutional lenders can quickly review your priority credit eligibility."
      ]}
      bestSuitedFor={[
        "Food processing units, snacks manufacturing, and spices packaging",
        "Garment stitching, hosiery, and handloom production units",
        "Corrugated packaging, plastic extrusion, and wooden furniture workshops",
        "Agricultural machinery spare parts fabricators",
        "Eligible women-led enterprises and first-generation MSME entrepreneurs"
      ]}
      features={[
        "Priority sector lending classification at partner banks",
        "Both term loan and working capital credit facilities",
        "Lower processing fee slabs at select institutional lenders",
        "Doorstep documentation collection across all 38 Bihar districts",
        "Structured assistance for machinery term financing with invoice quotes"
      ]}
      eligibilityCriteria={[
        "Valid Udyam Registration Certificate under Micro or Small classification",
        "Active operational workshop, plant, or trade premise located in Bihar",
        "Minimum 2 years of business existence with active GST filings",
        "Audited or CA-certified balance sheets showing positive operational profits",
        "Clean promoter credit history without past settlement flags"
      ]}
      requiredDocuments={[
        {
          category: "MSME & Enterprise Registration",
          items: ["Udyam Registration Certificate (with latest classification)", "GST Registration Certificate", "Factory/Workshop Lease Deed or Property Proof", "Electricity bills for previous 3 months"]
        },
        {
          category: "Financials & Tax Records",
          items: ["Last 2 years Income Tax Returns with Computation and Balance Sheets", "GSTR-3B monthly challans for past 12 months", "Quotations or proforma invoices for machinery purchase (if applicable)"]
        },
        {
          category: "Bank Accounts",
          items: ["12 months Business Current Account statements of all transacting banks"]
        }
      ]}
      faqs={[
        {
          question: "Is Udyam registration mandatory for an MSME loan?",
          answer: "Yes, having an active Udyam registration certificate is essential to qualify for priority sector institutional lending terms and subsidized processing charges."
        },
        {
          question: "Can I get a loan for buying new machinery?",
          answer: "Yes, machinery term loans are specifically facilitated where the bank pays the equipment manufacturer directly upon sanction and margin money deposit."
        }
      ]}
    />
  );
}
