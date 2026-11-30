import { Lead, Employee, LendingPartner, BlogPost, SystemSettings, TestimonialItem, LeadFollowUp } from './types';
import { COMPANY_CONFIG } from './config';

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: "EMP-000",
    name: "Gopikant Jha",
    email: "goikant77@gmail.com",
    phone: "+91 99346 29880",
    role: "super_admin",
    isActive: true,
    department: "Executive Management & Operations",
    assignedLeadsCount: 20,
    createdAt: "2026-01-01T10:00:00Z"
  },
  {
    id: "EMP-001",
    name: "Sunil Verma",
    email: "admin@pragatifinance.in",
    phone: "+91 99346 29880",
    role: "super_admin",
    isActive: true,
    department: "Executive Management",
    assignedLeadsCount: 14,
    createdAt: "2026-01-10T10:00:00Z"
  },
  {
    id: "EMP-002",
    name: "Pooja Kumari",
    email: "pooja@pragatifinance.in",
    phone: "+91 98350 43210",
    role: "sales_manager",
    isActive: true,
    department: "MSME Underwriting & Sales",
    assignedLeadsCount: 28,
    createdAt: "2026-01-15T11:00:00Z"
  },
  {
    id: "EMP-003",
    name: "Amitabh Ranjan",
    email: "amitabh@pragatifinance.in",
    phone: "+91 94700 89123",
    role: "loan_executive",
    isActive: true,
    department: "Field Credit & Verification",
    assignedLeadsCount: 19,
    createdAt: "2026-02-01T09:30:00Z"
  },
  {
    id: "EMP-004",
    name: "Anjali Mishra",
    email: "anjali@pragatifinance.in",
    phone: "+91 70044 11223",
    role: "telecaller",
    isActive: true,
    department: "Inbound Lead Qualification",
    assignedLeadsCount: 22,
    createdAt: "2026-02-10T10:15:00Z"
  }
];

export const INITIAL_PARTNERS: LendingPartner[] = [
  {
    id: "LP-001",
    name: "State Bank of India (SME Branch)",
    category: "psu_bank",
    productsOffered: ["msme_loan", "secured_business_loan", "loan_against_property"],
    minLoanAmountLakhs: 10,
    maxLoanAmountLakhs: 50,
    indicativeInterestRateRange: "9.75% - 13.50% p.a.",
    indicativeMinVintageYears: 3,
    indicativeMinTurnoverLakhs: 40,
    biharDistrictsCovered: ["All"],
    dsaCodeOrRef: "DSA-SBI-BR-4491",
    relationshipStatus: "active",
    spocName: "Manoj K. Pandey (Chief Manager - SME)",
    spocContact: "+91 94318 22101",
    spocEmail: "sme.gaya@sbi.co.in",
    internalNotes: "Strong appetite for Udyam-registered agro-processing units, flour mills, and rice mills with clear audited financials.",
    createdAt: "2026-01-05T08:00:00Z"
  },
  {
    id: "LP-002",
    name: "HDFC Bank Ltd. (Business Banking)",
    category: "private_bank",
    productsOffered: ["unsecured_business_loan", "secured_business_loan", "msme_loan"],
    minLoanAmountLakhs: 10,
    maxLoanAmountLakhs: 50,
    indicativeInterestRateRange: "13.25% - 17.50% p.a.",
    indicativeMinVintageYears: 2,
    indicativeMinTurnoverLakhs: 50,
    biharDistrictsCovered: ["All"],
    dsaCodeOrRef: "HDFC-DSA-EAST-091",
    relationshipStatus: "active",
    spocName: "Vikash Kumar (Regional Head)",
    spocContact: "+91 98354 11098",
    spocEmail: "vikash.bb@hdfcbank.com",
    internalNotes: "Prefers active GST filing and strong average bank balance (ABB) in current account.",
    createdAt: "2026-01-08T08:00:00Z"
  },
  {
    id: "LP-003",
    name: "Bajaj Finance Limited",
    category: "nbfc",
    productsOffered: ["unsecured_business_loan", "loan_against_property"],
    minLoanAmountLakhs: 10,
    maxLoanAmountLakhs: 45,
    indicativeInterestRateRange: "14.50% - 19.50% p.a.",
    indicativeMinVintageYears: 2,
    indicativeMinTurnoverLakhs: 30,
    biharDistrictsCovered: ["All"],
    dsaCodeOrRef: "BFL-BIHAR-9023",
    relationshipStatus: "active",
    spocName: "Alok Srivastava (Cluster Manager)",
    spocContact: "+91 99342 77651",
    spocEmail: "alok.sri@bajajfinserv.in",
    internalNotes: "Rapid turnaround (3-4 days). Excellent option for unsecured loans when customer has healthy banking and CIBIL 700+.",
    createdAt: "2026-01-12T08:00:00Z"
  },
  {
    id: "LP-004",
    name: "Tata Capital Financial Services",
    category: "nbfc",
    productsOffered: ["unsecured_business_loan", "msme_loan", "loan_against_property"],
    minLoanAmountLakhs: 15,
    maxLoanAmountLakhs: 50,
    indicativeInterestRateRange: "13.00% - 18.00% p.a.",
    indicativeMinVintageYears: 3,
    indicativeMinTurnoverLakhs: 60,
    biharDistrictsCovered: ["All"],
    dsaCodeOrRef: "TCFS-PATNA-551",
    relationshipStatus: "active",
    spocName: "Rashmi Ranjan (Branch Sales Manager)",
    spocContact: "+91 97714 88320",
    spocEmail: "r.ranjan@tatacapital.com",
    internalNotes: "Competitive rates on manufacturing machinery loans and secured commercial facilities.",
    createdAt: "2026-01-18T08:00:00Z"
  },
  {
    id: "LP-005",
    name: "Piramal Capital & Housing Finance",
    category: "nbfc",
    productsOffered: ["loan_against_property", "secured_business_loan"],
    minLoanAmountLakhs: 15,
    maxLoanAmountLakhs: 50,
    indicativeInterestRateRange: "10.50% - 14.50% p.a.",
    indicativeMinVintageYears: 2,
    indicativeMinTurnoverLakhs: 35,
    biharDistrictsCovered: ["All"],
    dsaCodeOrRef: "PIRAMAL-DSA-882",
    relationshipStatus: "active",
    spocName: "Deepak Choudhary (Territory Manager)",
    spocContact: "+91 94302 33419",
    spocEmail: "deepak.c@piramal.com",
    internalNotes: "Specialist in Loan Against Property in Tier-2/3 cities of Bihar including Gaya, Muzaffarpur, Darbhanga and Bhagalpur.",
    createdAt: "2026-01-20T08:00:00Z"
  }
];

export const INITIAL_LEADS: Lead[] = [
  {
    id: "BR-2026-00101",
    fullName: "Rameshwar Prasad Gupta",
    mobile: "9431245001",
    email: "rameshwar.gupta@biharflourmills.com",
    district: "Gaya (Headquarters)",
    city: "Gaya City",
    preferredContactMethod: "phone",
    businessName: "Maa Durga Flour & Modern Agro Mills",
    businessType: "Rice Mill / Flour Mill / Dal Mill",
    constitution: "proprietorship",
    businessVintageYears: 6,
    gstStatus: "registered",
    annualTurnoverLakhs: 145,
    monthlyTurnoverLakhs: 12.5,
    pincode: "823001",
    loanProduct: "msme_loan",
    requiredAmountLakhs: 35,
    loanPurpose: "Upgrading high-capacity automated grain sorter & seasonal paddy working capital",
    preferredTenureMonths: 48,
    existingLoans: true,
    existingMonthlyEmi: 42000,
    itrAvailability: "3_years",
    gstReturnsAvailability: "regular",
    bankStatementAvailability: "12_months",
    approxCibilScore: "740 - 780",
    propertyCollateralAvailable: true,
    propertyType: "industrial",
    approxPropertyMarketValueLakhs: 85,
    consentContact: true,
    consentShareWithLenders: true,
    consentTimestamp: "2026-11-20T09:15:00Z",
    leadSource: "google_search",
    utmSource: "google",
    utmMedium: "cpc",
    utmCampaign: "bihar_msme_expansion",
    landingPage: "/msme-loan",
    status: "submitted_to_lender",
    assignedEmployeeId: "EMP-002",
    assignedEmployeeName: "Pooja Kumari",
    assignedLenderId: "LP-001",
    assignedLenderName: "State Bank of India (SME Branch)",
    lenderApplicationRef: "SBI-SME-2026-8812",
    notes: [
      {
        id: "NOTE-1",
        authorId: "EMP-004",
        authorName: "Anjali Mishra",
        content: "Spoke with Mr. Gupta. Business operates since 2020 near Sherghati road. 3-year ITRs show consistent 18% YoY top-line growth. Sent document checklist via WhatsApp.",
        createdAt: "2026-11-20T10:30:00Z"
      },
      {
        id: "NOTE-2",
        authorId: "EMP-002",
        authorName: "Pooja Kumari",
        content: "All documents verified (GSTR-3B, 12M current a/c statement with SBI, Title deed of mill premises). File submitted to SBI SME branch manager.",
        createdAt: "2026-11-24T14:20:00Z"
      }
    ],
    history: [
      {
        id: "HIST-1",
        previousStatus: "new_lead",
        newStatus: "contacted",
        changedById: "EMP-004",
        changedByName: "Anjali Mishra",
        reason: "Initial qualification call completed",
        timestamp: "2026-11-20T10:30:00Z"
      },
      {
        id: "HIST-2",
        previousStatus: "contacted",
        newStatus: "qualified",
        changedById: "EMP-002",
        changedByName: "Pooja Kumari",
        reason: "Healthy turnover & clean banking",
        timestamp: "2026-11-21T11:00:00Z"
      },
      {
        id: "HIST-3",
        previousStatus: "qualified",
        newStatus: "submitted_to_lender",
        changedById: "EMP-002",
        changedByName: "Pooja Kumari",
        reason: "Dossier logged with SBI SME Credit Department",
        timestamp: "2026-11-24T14:20:00Z"
      }
    ],
    documents: [
      {
        id: "DOC-101",
        leadId: "BR-2026-00101",
        documentType: "pan",
        fileName: "pan_promoter_rameshwar.pdf",
        fileSize: 420000,
        fileUrl: "/secure-docs/BR-2026-00101/pan_promoter_rameshwar.pdf",
        uploadedAt: "2026-11-21T12:00:00Z",
        status: "verified",
        verifiedBy: "Pooja Kumari"
      },
      {
        id: "DOC-102",
        leadId: "BR-2026-00101",
        documentType: "bank_statement",
        fileName: "sbi_current_account_12m.pdf",
        fileSize: 3100000,
        fileUrl: "/secure-docs/BR-2026-00101/sbi_current_account_12m.pdf",
        uploadedAt: "2026-11-21T12:15:00Z",
        status: "verified",
        verifiedBy: "Pooja Kumari"
      }
    ],
    nextFollowUpDate: "2026-12-02",
    createdAt: "2026-11-20T09:15:00Z",
    updatedAt: "2026-11-24T14:20:00Z"
  },
  {
    id: "BR-2026-00102",
    fullName: "Md. Tariq Anwar",
    mobile: "9835012345",
    email: "tariq.anwar@patnahardware.in",
    district: "Patna",
    city: "Danapur, Patna",
    preferredContactMethod: "whatsapp",
    businessName: "Anwar Steel & Sanitary Ware Wholesalers",
    businessType: "Wholesale & Distribution (FMCG, Grains, Pharma, Electricals)",
    constitution: "partnership",
    businessVintageYears: 4,
    gstStatus: "registered",
    annualTurnoverLakhs: 210,
    monthlyTurnoverLakhs: 18.0,
    pincode: "801503",
    loanProduct: "unsecured_business_loan",
    requiredAmountLakhs: 25,
    loanPurpose: "Bulk procurement of steel fittings and bathroom hardware ahead of peak construction season",
    preferredTenureMonths: 36,
    existingLoans: false,
    existingMonthlyEmi: 0,
    itrAvailability: "3_years",
    gstReturnsAvailability: "regular",
    bankStatementAvailability: "12_months",
    approxCibilScore: "750+",
    propertyCollateralAvailable: false,
    consentContact: true,
    consentShareWithLenders: true,
    consentTimestamp: "2026-11-25T11:45:00Z",
    leadSource: "website",
    landingPage: "/unsecured-business-loan",
    status: "sanctioned",
    assignedEmployeeId: "EMP-002",
    assignedEmployeeName: "Pooja Kumari",
    assignedLenderId: "LP-002",
    assignedLenderName: "HDFC Bank Ltd. (Business Banking)",
    lenderApplicationRef: "HDFC-BB-PAT-90112",
    sanctionAmountLakhs: 25,
    notes: [
      {
        id: "NOTE-3",
        authorId: "EMP-002",
        authorName: "Pooja Kumari",
        content: "HDFC approved ₹25 Lakh at 14.25% reducing rate with 36-month tenure. Sanction letter received. Customer reviewing terms.",
        createdAt: "2026-11-29T16:00:00Z"
      }
    ],
    history: [
      {
        id: "HIST-4",
        previousStatus: "new_lead",
        newStatus: "qualified",
        changedById: "EMP-002",
        changedByName: "Pooja Kumari",
        reason: "Excellent credit score & no existing loans",
        timestamp: "2026-11-25T14:00:00Z"
      },
      {
        id: "HIST-5",
        previousStatus: "qualified",
        newStatus: "sanctioned",
        changedById: "EMP-002",
        changedByName: "Pooja Kumari",
        reason: "Sanction letter issued by HDFC Bank",
        timestamp: "2026-11-29T16:00:00Z"
      }
    ],
    documents: [],
    nextFollowUpDate: "2026-12-01",
    createdAt: "2026-11-25T11:45:00Z",
    updatedAt: "2026-11-29T16:00:00Z"
  },
  {
    id: "BR-2026-00103",
    fullName: "Vijay Shankar Jha",
    mobile: "9470129988",
    email: "vijay.jha@muzaffarpurfoods.com",
    district: "Muzaffarpur",
    city: "Bela Industrial Estate",
    preferredContactMethod: "phone",
    businessName: "Mithila Agro & Fruit Packaging Units",
    businessType: "Food Processing & Snacks Manufacturing",
    constitution: "private_limited",
    businessVintageYears: 5,
    gstStatus: "registered",
    annualTurnoverLakhs: 310,
    monthlyTurnoverLakhs: 26.0,
    pincode: "842005",
    loanProduct: "secured_business_loan",
    requiredAmountLakhs: 50,
    loanPurpose: "Setting up automated vacuum pack line for fruit pulp processing",
    preferredTenureMonths: 60,
    existingLoans: true,
    existingMonthlyEmi: 58000,
    itrAvailability: "3_years",
    gstReturnsAvailability: "regular",
    bankStatementAvailability: "12_months",
    approxCibilScore: "720 - 750",
    propertyCollateralAvailable: true,
    propertyType: "commercial",
    approxPropertyMarketValueLakhs: 120,
    consentContact: true,
    consentShareWithLenders: true,
    consentTimestamp: "2026-11-28T14:10:00Z",
    leadSource: "ca_accountant",
    referralCode: "CA-PAT-MANISH",
    status: "documents_pending",
    assignedEmployeeId: "EMP-003",
    assignedEmployeeName: "Amitabh Ranjan",
    notes: [
      {
        id: "NOTE-4",
        authorId: "EMP-003",
        authorName: "Amitabh Ranjan",
        content: "Met director Mr. Jha at Bela factory. Property papers for commercial godown need updated mutation receipt from Muzaffarpur circle office. Promised by Thursday.",
        createdAt: "2026-11-28T17:00:00Z"
      }
    ],
    history: [],
    documents: [],
    nextFollowUpDate: "2026-12-03",
    createdAt: "2026-11-28T14:10:00Z",
    updatedAt: "2026-11-28T17:00:00Z"
  },
  {
    id: "BR-2026-00104",
    fullName: "Sunita Devi Agarwal",
    mobile: "9835822334",
    email: "sunita.agarwal@begusaraisarees.com",
    district: "Begusarai",
    city: "Main Market, Begusarai",
    preferredContactMethod: "whatsapp",
    businessName: "Shree Radhey Vastralaya",
    businessType: "Retail Trade (Kirana, Clothing, Electronics, Hardware)",
    constitution: "proprietorship",
    businessVintageYears: 7,
    gstStatus: "registered",
    annualTurnoverLakhs: 90,
    monthlyTurnoverLakhs: 7.8,
    pincode: "851101",
    loanProduct: "unsecured_business_loan",
    requiredAmountLakhs: 18,
    loanPurpose: "Pre-wedding season saree & designer apparel showroom inventory",
    preferredTenureMonths: 24,
    existingLoans: false,
    existingMonthlyEmi: 0,
    itrAvailability: "2_years",
    gstReturnsAvailability: "regular",
    bankStatementAvailability: "12_months",
    approxCibilScore: "700 - 730",
    propertyCollateralAvailable: false,
    consentContact: true,
    consentShareWithLenders: true,
    consentTimestamp: "2026-11-29T10:00:00Z",
    leadSource: "facebook",
    utmSource: "facebook",
    utmMedium: "paid_social",
    utmCampaign: "festive_retail_finance",
    status: "new_lead",
    assignedEmployeeId: "EMP-004",
    assignedEmployeeName: "Anjali Mishra",
    notes: [],
    history: [],
    documents: [],
    nextFollowUpDate: "2026-12-01",
    createdAt: "2026-11-29T10:00:00Z",
    updatedAt: "2026-11-29T10:00:00Z"
  },
  {
    id: "BR-2026-00105",
    fullName: "Arbind Kumar Singh",
    mobile: "9934098765",
    email: "arbind.transport@rohtas.com",
    district: "Rohtas (Sasaram)",
    city: "Dehri-on-Sone",
    preferredContactMethod: "phone",
    businessName: "Shonbhadra Logistics & Heavy Transport",
    businessType: "Transport, Logistics & Fleet Operations",
    constitution: "proprietorship",
    businessVintageYears: 8,
    gstStatus: "registered",
    annualTurnoverLakhs: 180,
    monthlyTurnoverLakhs: 15.0,
    pincode: "821307",
    loanProduct: "loan_against_property",
    requiredAmountLakhs: 40,
    loanPurpose: "Acquiring 2 commercial vehicle trailers and working capital for sand/stone freight contracts",
    preferredTenureMonths: 60,
    existingLoans: true,
    existingMonthlyEmi: 38000,
    itrAvailability: "3_years",
    gstReturnsAvailability: "regular",
    bankStatementAvailability: "12_months",
    approxCibilScore: "710 - 740",
    propertyCollateralAvailable: true,
    propertyType: "residential",
    approxPropertyMarketValueLakhs: 90,
    consentContact: true,
    consentShareWithLenders: true,
    consentTimestamp: "2026-11-15T11:20:00Z",
    leadSource: "referral",
    status: "disbursed",
    assignedEmployeeId: "EMP-003",
    assignedEmployeeName: "Amitabh Ranjan",
    assignedLenderId: "LP-005",
    assignedLenderName: "Piramal Capital & Housing Finance",
    lenderApplicationRef: "PIR-LAP-SAS-4491",
    sanctionAmountLakhs: 38,
    disbursedAmountLakhs: 38,
    notes: [
      {
        id: "NOTE-5",
        authorId: "EMP-003",
        authorName: "Amitabh Ranjan",
        content: "Disbursement completed directly to customer's current account. Legal valuation cleared at ₹88 Lakh.",
        createdAt: "2026-11-27T15:30:00Z"
      }
    ],
    history: [],
    documents: [],
    createdAt: "2026-11-15T11:20:00Z",
    updatedAt: "2026-11-27T15:30:00Z"
  }
];

export const INITIAL_FOLLOWUPS: LeadFollowUp[] = [
  {
    id: "FU-001",
    leadId: "BR-2026-00104",
    customerName: "Sunita Devi Agarwal",
    customerPhone: "9835822334",
    businessName: "Shree Radhey Vastralaya",
    scheduledDate: "2026-12-01",
    scheduledTime: "11:30",
    assignedToId: "EMP-004",
    assignedToName: "Anjali Mishra",
    notes: "Call to understand exact GST filing vintage and introduce unsecured loan structure.",
    status: "pending",
    createdAt: "2026-11-29T10:15:00Z"
  },
  {
    id: "FU-002",
    leadId: "BR-2026-00102",
    customerName: "Md. Tariq Anwar",
    customerPhone: "9835012345",
    businessName: "Anwar Steel & Sanitary Ware Wholesalers",
    scheduledDate: "2026-12-01",
    scheduledTime: "14:00",
    assignedToId: "EMP-002",
    assignedToName: "Pooja Kumari",
    notes: "Follow up on HDFC Bank sanction letter signing and NACH mandate submission.",
    status: "pending",
    createdAt: "2026-11-29T16:15:00Z"
  },
  {
    id: "FU-003",
    leadId: "BR-2026-00101",
    customerName: "Rameshwar Prasad Gupta",
    customerPhone: "9431245001",
    businessName: "Maa Durga Flour & Modern Agro Mills",
    scheduledDate: "2026-12-02",
    scheduledTime: "12:00",
    assignedToId: "EMP-002",
    assignedToName: "Pooja Kumari",
    notes: "Check with SBI SME credit processing cell regarding technical valuation report clearance.",
    status: "pending",
    createdAt: "2026-11-24T14:30:00Z"
  },
  {
    id: "FU-004",
    leadId: "BR-2026-00103",
    customerName: "Vijay Shankar Jha",
    customerPhone: "9470129988",
    businessName: "Mithila Agro & Fruit Packaging Units",
    scheduledDate: "2026-12-03",
    scheduledTime: "15:30",
    assignedToId: "EMP-003",
    assignedToName: "Amitabh Ranjan",
    notes: "Collect updated circle office mutation receipt for Bela godown property.",
    status: "pending",
    createdAt: "2026-11-28T17:10:00Z"
  }
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: "BLOG-001",
    slug: "business-loans-in-bihar-complete-guide",
    title: "Business Loans in Bihar: Complete Guide for MSMEs & Traders (2026)",
    summary: "Discover how small business owners, rice mills, and manufacturers in Bihar can access business funding from ₹10 lakh to ₹1 Crore through authorized banking channels.",
    category: "MSME Finance Guide",
    author: "Gopikant Jha, Director",
    coverImage: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80",
    seoTitle: "Business Loans in Bihar (₹10L to ₹1 Crore) - Eligibility, Documents & Guide",
    seoDescription: "Comprehensive guide to securing business loans and MSME credit across Bihar including Patna, Gaya, Muzaffarpur, and Bhagalpur.",
    readTimeMinutes: 6,
    published: true,
    publishedAt: "2026-11-15T09:00:00Z",
    updatedAt: "2026-11-15T09:00:00Z",
    content: `
### The Changing Landscape of Enterprise Finance in Bihar

Over the past five years, Bihar's commercial economy has witnessed remarkable diversification. From the established agro-milling and trading corridors of Gaya, Rohtas, and Purnia to dynamic industrial pockets in Hajipur, Muzaffarpur, and Bihta, entrepreneurship is thriving. However, timely access to institutional credit remains the single most critical lever for scalable business growth.

As a dedicated business loan facilitation partner (DSA) headquartered in Gaya, our primary objective is to help commercial enterprises navigate institutional underwriting norms across multiple associated Banks and NBFCs.

### Key Business Financing Avenues Available in Bihar

1. **Unsecured Business Loans (₹10 Lakh to ₹40 Lakh):**
   Tailored for retail and wholesale businesses demonstrating consistent monthly bank credits without pledging physical land or property collateral.

2. **Secured Business Loans & Working Capital Facilities (₹15 Lakh to ₹1 Crore+):**
   Designed for manufacturing units, cold chains, and industrial processors with registered property assets seeking lower interest outlays.

3. **Priority Sector MSME Loans:**
   Specially structured programs aligned with government priority sector lending definitions for enterprises registered with Udyam.

### Typical Lender Underwriting Criteria in Bihar

- **Operating Vintage:** Most institutional lenders look for a minimum of 2 to 3 years in uninterrupted commercial activity.
- **Banking Healthy Ratios:** Average Bank Balance (ABB), inward clearing return count (preferably zero), and monthly credit summation matching reported GST turnover.
- **Credit Bureau Score:** CIBIL TransUnion score of 700+ significantly accelerates term sanctions.
    `
  },
  {
    id: "BLOG-002",
    slug: "msme-loan-eligibility-documents-bihar",
    title: "MSME Loan Eligibility & Essential Documents Checklist in Bihar",
    summary: "A practical, step-by-step checklist of financial statements, GST returns, and registration certificates required when applying for business finance.",
    category: "Documentation & Process",
    author: "Pooja Kumari, Credit Lead",
    coverImage: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80",
    seoTitle: "MSME Loan Eligibility Criteria & Required Documents in Bihar",
    seoDescription: "Find out the exact documentation checklist required by institutional lenders for business loans between ₹10L and ₹1 Crore in Bihar.",
    readTimeMinutes: 5,
    published: true,
    publishedAt: "2026-11-20T10:00:00Z",
    updatedAt: "2026-11-20T10:00:00Z",
    content: `
### Preparing an Audit-Ready Business Loan File

When an enterprise in Gaya or Patna approaches a bank or NBFC for a business loan between ₹10 lakh and ₹1 Crore, the speed of approval depends directly on file completeness. Financial institutions in India operate under strict regulatory underwriting standards.

### The 4 Pillars of Lender Evaluation

1. **KYC & Statutory Identity:** PAN cards of all promoters/directors, Udyam Registration, and active GST registration certificate.
2. **Cash Flow & Banking Track Record:** 12 consecutive months of official current account statements from your primary transacting bank.
3. **Financial Solvency Proof:** 2 to 3 years of Income Tax Returns (ITR) accompanied by complete computation sheets, Profit & Loss statements, and Balance Sheets.
4. **Physical Verification:** Verification of operating commercial premises and residential address within Bihar.

### Common Documentation Pitfalls to Avoid

- **Discrepancy between GST Turnover and Banking Credits:** Ensure monthly GSTR-3B filings correspond with actual bank deposits.
- **Unexplained Cheque Bounces:** Technical or financial bounces in the last 6 months must be explained with proper bank vouchers.
    `
  },
  {
    id: "BLOG-003",
    slug: "business-loan-vs-loan-against-property-lap",
    title: "Unsecured Business Loan vs Loan Against Property (LAP): Which is Right for You?",
    summary: "Compare tenure, interest rates, collateral obligations, and processing timelines to choose the optimal financing route for your enterprise.",
    category: "Financial Planning",
    author: "Gopikant Jha, Director",
    coverImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    seoTitle: "Business Loan vs Loan Against Property (LAP) in Bihar - Detailed Comparison",
    seoDescription: "Detailed comparison between unsecured business loans and loan against property (LAP) in terms of EMI, interest rate, and tenure.",
    readTimeMinutes: 7,
    published: true,
    publishedAt: "2026-11-25T11:00:00Z",
    updatedAt: "2026-11-25T11:00:00Z",
    content: `
### Strategic Capital Allocation for Growing Enterprises

Every business owner confronts the dilemma: Should you take an unsecured business loan with faster sanction or pledge commercial/residential property for a Loan Against Property (LAP)?

### Comparative Summary

| Parameter | Unsecured Business Loan | Loan Against Property (LAP) |
|---|---|---|
| **Collateral Required** | None | Residential / Commercial / Industrial Property |
| **Loan Amount Range** | ₹10 Lakh to ₹50 Lakh | ₹15 Lakh to ₹1 Crore+ |
| **Typical Repayment Tenure** | 12 to 48 Months | 36 to 120 Months |
| **Indicative Interest Range** | 13.5% to 19.5% p.a. | 9.99% to 14.0% p.a. |
| **Processing Turnaround** | 3 to 7 working days | 10 to 18 working days (legal & technical) |
| **Ideal Use Case** | Urgent inventory, seasonal peaks | Machinery purchase, factory expansion, debt consolidation |

### Recommendation for Bihar Business Owners

If your business requires rapid liquidity to capitalise on immediate wholesale inventory or trade contracts, an unsecured loan avoids property title verifications. However, if you are purchasing expensive manufacturing machinery or constructing godowns, LAP provides significantly lower monthly EMI burdens.
    `
  }
];

export const INITIAL_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "TEST-001",
    clientName: "Rameshwar Prasad Gupta",
    businessName: "Maa Durga Flour & Agro Mills",
    businessType: "Agro Processing & Milling",
    district: "Gaya",
    loanProduct: "MSME Business Loan",
    sanctionAmountLakhs: 35,
    quote: "Pragati Finance's team in Gaya helped us structure our 3-year financials and coordinate with our lender's SME team without any confusion. Their transparent approach and local presence made a huge difference.",
    isPermissioned: true,
    isActive: true,
    date: "2026-11-25"
  },
  {
    id: "TEST-002",
    clientName: "Md. Tariq Anwar",
    businessName: "Anwar Steel & Hardware",
    businessType: "Wholesale & Distribution",
    district: "Patna",
    loanProduct: "Unsecured Business Loan",
    sanctionAmountLakhs: 25,
    quote: "As a wholesale distributor in Danapur, we needed seasonal working capital. The team handled our file with exceptional professionalism and facilitated sanction in less than a week without asking for any upfront fees.",
    isPermissioned: true,
    isActive: true,
    date: "2026-11-29"
  }
];

export const INITIAL_SETTINGS: SystemSettings = {
  companyName: COMPANY_CONFIG.name,
  legalEntityName: COMPANY_CONFIG.legalName,
  tagline: COMPANY_CONFIG.tagline,
  dsaRegistrationNote: "Authorized Business Loan Intermediary & DSA Channel Partner in Bihar",
  headquartersAddress: COMPANY_CONFIG.headquarters.street,
  city: COMPANY_CONFIG.headquarters.city,
  state: COMPANY_CONFIG.headquarters.state,
  pincode: COMPANY_CONFIG.headquarters.pincode,
  primaryPhone: COMPANY_CONFIG.contact.phone,
  alternatePhone: COMPANY_CONFIG.contact.tollFree,
  whatsappNumber: COMPANY_CONFIG.contact.mobileWhatsApp,
  supportEmail: COMPANY_CONFIG.contact.supportEmail,
  grievanceOfficerName: COMPANY_CONFIG.grievanceOfficer.name,
  grievanceOfficerEmail: COMPANY_CONFIG.grievanceOfficer.email,
  grievanceOfficerPhone: COMPANY_CONFIG.grievanceOfficer.phone,
  workingHours: COMPANY_CONFIG.contact.workingHours,
  whatsappApi: {
    enabled: false,
    provider: "meta_cloud",
    apiKeyConfigured: false,
    templateName: "lead_acknowledgement_v1"
  },
  emailSmtp: {
    enabled: false,
    host: "smtp.mailgun.org",
    port: 587,
    senderEmail: "notifications@pragatifinance.in",
    configured: false
  },
  googleSheetsSync: {
    enabled: false,
    spreadsheetId: "",
    configured: false
  },
  metaPixelId: "",
  googleAnalyticsId: ""
};
