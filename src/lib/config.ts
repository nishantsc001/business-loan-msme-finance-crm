export const COMPANY_CONFIG = {
  name: "Pragati Business Finance",
  legalName: "Pragati Business Finance Services (DSA)",
  shortName: "Pragati Finance",
  roleDisclosure: "Direct Selling Agent (DSA) / Financial Facilitator",
  statutoryDisclosure: "Pragati Business Finance operates as a professional Direct Selling Agent (DSA) and loan facilitator assisting commercial enterprises with business financing applications. We are NOT a bank, NBFC, or direct lender. We do NOT sanction or disburse loans directly. All loan assessments, interest rates, approvals, and disbursements are executed at the sole discretion of our associated RBI-regulated Banks and NBFCs based on their underwriting criteria.",
  tagline: "Empowering Bihar's MSMEs & Entrepreneurs with Business Funding",
  headquarters: {
    street: "2nd Floor, Mahavir Complex, Rai Kashinath More, AP Colony",
    city: "Gaya",
    district: "Gaya",
    state: "Bihar",
    pincode: "823001",
    country: "India"
  },
  patnaBranch: {
    street: "4th Floor, Grand Plaza, Fraser Road",
    city: "Patna",
    state: "Bihar",
    pincode: "800001"
  },
  contact: {
    phone: "+91 99346 29880",
    tollFree: "1800 890 4589",
    mobileWhatsApp: "+91 99346 29880",
    email: "enquiry@pragatifinance.in",
    supportEmail: "goikant77@gmail.com",
    grievanceEmail: "goikant77@gmail.com",
    workingHours: "Monday to Saturday: 9:30 AM to 6:30 PM (IST)"
  },
  grievanceOfficer: {
    name: "Gopikant Jha",
    designation: "Principal Director & Grievance Officer",
    email: "goikant77@gmail.com",
    phone: "+91 99346 29880",
    address: "2nd Floor, Mahavir Complex, Rai Kashinath More, AP Colony, Gaya, Bihar 823001"
  },
  loanLimits: {
    minAmountLakhs: 10,
    maxAmountLakhs: 100,
    minAmountRupees: 1000000,
    maxAmountRupees: 10000000,
    minTenureMonths: 12,
    maxTenureMonths: 84,
    indicativeMinRoi: 10.5,
    indicativeMaxRoi: 24.0,
  },
  serviceCoverage: "All 38 Districts of Bihar, India"
};

export const LOAN_PRODUCTS = [
  {
    slug: "unsecured-business-loan",
    title: "Unsecured Business Loan",
    badge: "No Collateral Required",
    image: "https://images.unsplash.com/photo-1556742049-0a67e5572293?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Fast working capital and growth financing without pledging property or real estate collateral, subject to lender eligibility.",
    minAmount: "₹10 Lakh",
    maxAmount: "₹50 Lakh",
    tenure: "12 to 48 Months",
    roi: "Starting 13.5% p.a.*",
    bestFor: "Retailers, wholesalers, traders, and service firms needing instant liquidity for inventory or seasonal demand.",
    features: [
      "No real estate or land collateral required",
      "Assessment based on business turnover & bank cash flow",
      "Minimal documentation with fast turnaround",
      "Flexible repayment tenures up to 48 months",
      "Direct disbursement to your current business account"
    ],
    eligibility: [
      "Minimum 2+ years of continuous business operations in Bihar",
      "Annual turnover of ₹40 Lakh+ with active GST registration",
      "Clean 12-month current account banking track record",
      "Satisfactory bureau credit score (typically 680+)",
      "Age of applicant/promoter between 24 and 65 years"
    ],
    documents: [
      "Promoter KYC: PAN Card and Proof of Identity/Address",
      "Business Proof: GST Registration Certificate, Udyam MSME Certificate",
      "Banking: Latest 12 months Business Current Account statements",
      "Income: Last 2 years ITR with Computation of Income and Financials",
      "Business ownership or rented commercial premises agreement"
    ]
  },
  {
    slug: "secured-business-loan",
    title: "Secured Business Loan",
    badge: "Higher Limits & Lower ROI",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Structured business funding backed by commercial, residential, or industrial assets for significant expansion or plant upgrades.",
    minAmount: "₹15 Lakh",
    maxAmount: "₹1 Crore",
    tenure: "24 to 84 Months",
    roi: "Starting 10.75% p.a.*",
    bestFor: "Established manufacturers, rice mills, flour mills, cold storage operators, and fleet logistics firms.",
    features: [
      "Competitive interest rates compared to unsecured facilities",
      "Longer repayment tenure reducing monthly EMI pressure",
      "High loan-to-value (LTV) against clear-title property",
      "Suitable for large capital expenditure and machinery purchase",
      "Structured overdraft (OD) or term loan options"
    ],
    eligibility: [
      "Minimum 3 years of profitable commercial operations",
      "Mortgageable residential, commercial, or approved industrial property",
      "Clear title chain with mutation and up-to-date tax receipts",
      "Sufficient Debt Service Coverage Ratio (DSCR) to service debt",
      "Applicant must be proprietor, partner, or director"
    ],
    documents: [
      "Promoter & Business KYC documents",
      "Complete chain of property title deeds, sanctioned map, mutation slip",
      "Last 3 years audited balance sheets and ITR copies",
      "12 months primary banking statements of all business accounts",
      "Existing loan sanction letters and repayment track records (if any)"
    ]
  },
  {
    slug: "msme-loan",
    title: "MSME Business Loan",
    badge: "Government Scheme Aligned",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Specialised financing packages designed for micro, small, and medium enterprises holding valid Udyam registration in Bihar.",
    minAmount: "₹10 Lakh",
    maxAmount: "₹1 Crore",
    tenure: "12 to 60 Months",
    roi: "Starting 11.25% p.a.*",
    bestFor: "Udyam-registered manufacturing units, food processors, agro-mills, fabrication workshops, and packaging firms.",
    features: [
      "Aligned with leading Bank & NBFC priority sector lending mandates",
      "Subsidised processing charges at select institutional partners",
      "Working capital term loans, machinery term loans, or cash credit (CC)",
      "Dedicated DSA loan manager to expedite documentation",
      "Support for eligible women entrepreneurs and SC/ST promoters"
    ],
    eligibility: [
      "Valid Udyam Registration Certificate (Micro or Small category)",
      "Active GST returns filing history (minimum 12 months)",
      "Operational physical premises located within Bihar",
      "Positive operating profit in at least one of the last two financial years",
      "No past willful default or write-off in credit bureau"
    ],
    documents: [
      "Udyam MSME Registration Certificate",
      "PAN Card of Business & Promoters",
      "GSTR-3B and GSTR-1 for previous 12 months",
      "Last 2 years Income Tax Returns with balance sheet & P&L",
      "Electricity bill of factory/workshop or lease agreement"
    ]
  },
  {
    slug: "loan-against-property",
    title: "Loan Against Property (LAP)",
    badge: "Low EMI & Long Tenure",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Unlock the hidden value in your owned residential or commercial property in Bihar to infuse long-term liquidity into your business.",
    minAmount: "₹15 Lakh",
    maxAmount: "₹1 Crore+",
    tenure: "36 to 120 Months",
    roi: "Starting 9.99% p.a.*",
    bestFor: "Property-owning business owners requiring substantial low-cost capital for multiple business purposes.",
    features: [
      "Lowest monthly EMI among all business loan categories",
      "Extended repayment tenure up to 10 years (120 months)",
      "Retain full commercial usage and ownership of the mortgaged property",
      "Self-occupied residential, commercial shops, and godowns accepted",
      "Balance transfer (BT) with top-up facility available"
    ],
    eligibility: [
      "Property must be located within municipal or approved development limits",
      "Clear, marketable freehold title without ongoing litigation",
      "Co-owners of property must join as co-applicants",
      "Viable cash flow to repay monthly instalments",
      "Business vintage of at least 2 years"
    ],
    documents: [
      "Original registered Sale Deed / Gift Deed / Conveyance Deed",
      "Khatiyan, Jamabandi / Mutation receipt, and latest Property Tax receipt",
      "Approved building plan or LPC (Land Possession Certificate) where required",
      "KYC of property owners and applicants",
      "Income proof: Last 2 years ITR and 12-month bank statements"
    ]
  }
];
