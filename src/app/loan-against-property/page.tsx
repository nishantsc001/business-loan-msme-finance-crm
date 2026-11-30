import React from 'react';
import { Metadata } from 'next';
import { ProductPageTemplate } from '@/components/ProductPageTemplate';
import { COMPANY_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: `Loan Against Property (LAP) in Bihar (Upto ₹1 Crore) | Lowest EMI | ${COMPANY_CONFIG.name}`,
  description: `Unlock high value commercial funding from ₹15 Lakh to ₹1 Crore against residential or commercial property in Bihar with 10-year tenures and lowest monthly EMIs.`,
};

export default function LoanAgainstPropertyPage() {
  return (
    <ProductPageTemplate
      title="Loan Against Property (LAP)"
      badge="Extended 10-Year Tenure"
      heroHeadline="Loan Against Property (LAP) from ₹15 Lakh to ₹1 Crore"
      heroSubheadline="Unlock the hidden commercial liquidity in your residential house, commercial showroom, or godown in Bihar with repayment tenures up to 10 years and lowest monthly EMIs."
      loanRange="₹15 Lakh to ₹1 Crore"
      indicativeRoi="Starting 9.99% p.a.*"
      tenureRange="36 to 120 Months"
      processingTime="10 to 18 Working Days"
      productTypeParam="loan_against_property"
      image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
      productExplanation={[
        "Loan Against Property (LAP) is one of the most cost-effective borrowing instruments for entrepreneurs. By pledging an owned, clear-title residential or commercial property with an institutional lender, you secure substantial capital while retaining full continuous possession and business use of the asset.",
        "Because the loan is secured by prime real estate, lending institutions offer their most attractive interest rates and tenures stretching up to 10 years (120 months). This translates to drastically lower monthly instalments compared to short-term unsecured borrowings."
      ]}
      bestSuitedFor={[
        "Entrepreneurs wanting to replace expensive short-term loans with low-cost debt",
        "Business owners purchasing major equipment or expanding godown storage",
        "Retailers expanding to multi-location showroom chains across Bihar",
        "Manufacturers building warehouse extensions or setting up solar plants"
      ]}
      features={[
        "Lowest monthly EMI among all business financing categories",
        "Extended repayment tenure up to 10 years (120 months)",
        "Residential properties, commercial shops, and godowns accepted",
        "Balance transfer (BT) from existing lenders with substantial top-up loans",
        "Full commercial usage and legal ownership of your property remains with you"
      ]}
      eligibilityCriteria={[
        "Applicant or co-applicant must be legal title holder of the mortgaged property",
        "Clear, marketable freehold title without encumbrance or ongoing court disputes",
        "Property must have updated mutation (Dakhil-Kharij) and land revenue receipts",
        "Stable verifiable income/cash flow from business or commercial rentals",
        "Property located within municipal limits or approved urban boundaries in Bihar"
      ]}
      requiredDocuments={[
        {
          category: "Property Legal Title Records",
          items: [
            "Registered Sale Deed / Gift Deed / Partition Deed (Original)",
            "Khatiyan, Jamabandi / Online Mutation Receipt (Dakhil Kharij)",
            "Up-to-date Municipal / Panchayat Land Revenue Tax Receipts (Laghu)",
            "Approved architectural plan or Land Possession Certificate (LPC)"
          ]
        },
        {
          category: "Applicant Financials",
          items: [
            "PAN Card and Aadhaar of all property owners & business partners",
            "Last 3 years Income Tax Returns with Computation & Financials",
            "Last 12 months Bank Statements of all operative accounts"
          ]
        }
      ]}
      faqs={[
        {
          question: "Can I take a Loan Against Property if the property is already rented out?",
          answer: "Yes, rented commercial and residential properties are accepted. Rental income can even be added to your cash flows to enhance your loan eligibility."
        },
        {
          question: "Can I transfer my existing high-interest LAP from another lender?",
          answer: "Yes, balance transfer (BT) facilities are readily available, often bundled with an additional top-up loan at lower interest rates."
        }
      ]}
    />
  );
}
