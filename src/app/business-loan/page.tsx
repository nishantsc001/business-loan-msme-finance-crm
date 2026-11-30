import React from 'react';
import { Metadata } from 'next';
import { ProductPageTemplate } from '@/components/ProductPageTemplate';
import { COMPANY_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: `Business Loans in Bihar (₹10L - ₹1 Crore) | ${COMPANY_CONFIG.name}`,
  description: `Explore business financing solutions from ₹10 lakh to ₹1 Crore for working capital, machinery, and trade expansion across Bihar via associated Banks & NBFCs.`,
};

export default function BusinessLoanPage() {
  return (
    <ProductPageTemplate
      title="Business Loan"
      badge="Commercial Business Finance"
      heroHeadline="Business Financing from ₹10 Lakh to ₹1 Crore in Bihar"
      heroSubheadline="Empowering proprietary firms, partnerships, and private companies with structured credit solutions for working capital, seasonal stock, and business expansion."
      loanRange="₹10 Lakh to ₹1 Crore"
      indicativeRoi="Starting 10.5% p.a.*"
      tenureRange="12 to 60 Months"
      processingTime="3 to 7 Working Days"
      productTypeParam="unsecured_business_loan"
      image="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80"
      productExplanation={[
        "Business loans are specialized commercial credit facilities provided by institutional lenders (commercial banks and non-banking financial companies) to registered business enterprises. In a fast-growing state like Bihar, access to timely commercial capital is essential for business continuity and market expansion.",
        "As an experienced Direct Selling Agent (DSA) based in Gaya, Pragati Business Finance bridges the gap between local enterprise owners and leading institutional lenders. We evaluate your turnover, GST compliance, and current account banking to recommend suitable lender options matching your cash flow profile."
      ]}
      bestSuitedFor={[
        "Wholesalers and FMCG distributors needing bulk inventory purchase capital",
        "Retail showroom owners preparing for festive or wedding demand",
        "Rice, flour, and dal mill operators managing raw paddy procurement",
        "Commercial transport and logistics fleet operators",
        "Light engineering and metal fabrication workshops across Bihar"
      ]}
      features={[
        "Flexible loan quantum from ₹10 Lakh to ₹1 Crore",
        "No collateral required for eligible unsecured options",
        "Tenures up to 5 years with predictable monthly EMI schedules",
        "Direct disbursement into your primary business current account",
        "Doorstep documentation and personalized assistance from our Gaya team",
        "Support across all 38 districts of Bihar"
      ]}
      eligibilityCriteria={[
        "Business operational track record of at least 2 to 3 years in Bihar",
        "Annual business turnover of ₹40 Lakh+ documented via GST returns",
        "Regular 12-month current account banking with satisfactory average balance",
        "Credit Bureau score (CIBIL) of 680 or higher with clean repayment record",
        "Applicant age between 23 and 65 years at the time of maturity"
      ]}
      requiredDocuments={[
        {
          category: "Promoter & Business KYC",
          items: ["PAN Card of Business & Promoters", "Aadhaar Card of Promoters", "Udyam MSME Registration Certificate", "GST Registration Certificate & Trade License"]
        },
        {
          category: "Financials & Tax Returns",
          items: ["Last 2 to 3 years Income Tax Returns (ITR)", "Computation of Income sheets, Balance Sheets & P&L", "Last 12 months GSTR-3B and GSTR-1 filings"]
        },
        {
          category: "Banking Statements",
          items: ["Latest 12 months Business Current Account statements (PDF from net banking)", "Statements of any existing loan accounts and sanction letters"]
        }
      ]}
      faqs={[
        {
          question: "Can I get a business loan if my firm is a sole proprietorship?",
          answer: "Yes, sole proprietorships are eligible provided the proprietor provides personal KYC, business registration (GST/Udyam), 12-month current account bank statements, and 2-3 years ITR."
        },
        {
          question: "Does Pragati Business Finance lend directly?",
          answer: "No. We operate strictly as a Direct Selling Agent (DSA). We facilitate and coordinate your application with associated institutional Banks and NBFCs. Final sanction and disbursement are executed solely by the lender."
        },
        {
          question: "Is there any upfront fee charged by your team?",
          answer: "No, we do not charge upfront processing or consultation fees to borrowers. All statutory bank processing charges (if applicable) are deducted directly by the institutional lender upon sanction."
        }
      ]}
    />
  );
}
