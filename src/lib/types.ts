export type LoanProductType = 
  | 'unsecured_business_loan'
  | 'secured_business_loan'
  | 'msme_loan'
  | 'loan_against_property';

export type LeadStatus =
  | 'new_lead'
  | 'contacted'
  | 'interested'
  | 'qualified'
  | 'documents_pending'
  | 'submitted_to_lender'
  | 'under_review'
  | 'sanctioned'
  | 'disbursed'
  | 'not_interested'
  | 'not_eligible'
  | 'rejected'
  | 'lost';

export type EmployeeRole = 
  | 'super_admin'
  | 'admin'
  | 'sales_manager'
  | 'telecaller'
  | 'loan_executive';

export type LeadSource =
  | 'website'
  | 'google_search'
  | 'facebook'
  | 'instagram'
  | 'whatsapp'
  | 'referral'
  | 'ca_accountant'
  | 'google_maps'
  | 'direct_calling'
  | 'business_association';

export type BusinessConstitution =
  | 'proprietorship'
  | 'partnership'
  | 'llp'
  | 'private_limited'
  | 'public_limited'
  | 'one_person_company';

export interface LeadNote {
  id: string;
  authorId: string;
  authorName: string;
  content: string;
  createdAt: string;
}

export interface LeadStatusHistory {
  id: string;
  previousStatus: LeadStatus;
  newStatus: LeadStatus;
  changedById: string;
  changedByName: string;
  reason?: string;
  timestamp: string;
}

export interface LeadDocument {
  id: string;
  leadId: string;
  documentType: 'pan' | 'aadhaar' | 'gst_returns' | 'itr' | 'bank_statement' | 'balance_sheet' | 'property_paper' | 'electricity_bill' | 'other';
  fileName: string;
  fileSize: number;
  fileUrl: string;
  uploadedAt: string;
  status: 'pending_verification' | 'verified' | 'rejected';
  rejectionReason?: string;
  verifiedBy?: string;
}

export interface LeadFollowUp {
  id: string;
  leadId: string;
  customerName: string;
  customerPhone: string;
  businessName: string;
  scheduledDate: string; // YYYY-MM-DD
  scheduledTime: string; // HH:mm
  assignedToId: string;
  assignedToName: string;
  notes: string;
  status: 'pending' | 'completed' | 'cancelled' | 'overdue';
  completedAt?: string;
  outcome?: string;
  createdAt: string;
}

export interface Lead {
  id: string; // e.g. BR-2026-00101
  // Step 1: Personal
  fullName: string;
  mobile: string;
  email: string;
  district: string; // One of Bihar 38 districts
  city: string;
  preferredContactMethod: 'phone' | 'whatsapp' | 'email';

  // Step 2: Business
  businessName: string;
  businessType: string; // Retail, Manufacturing, Mill, Transport, Wholesale, etc.
  constitution: BusinessConstitution;
  businessVintageYears: number;
  gstStatus: 'registered' | 'unregistered' | 'composition';
  annualTurnoverLakhs: number;
  monthlyTurnoverLakhs: number;
  pincode: string;

  // Step 3: Loan Requirement
  loanProduct: LoanProductType;
  requiredAmountLakhs: number; // 10 to 50
  loanPurpose: string;
  preferredTenureMonths: number;
  existingLoans: boolean;
  existingMonthlyEmi: number;

  // Step 4: Financial Profile
  itrAvailability: '3_years' | '2_years' | '1_year' | 'not_filed';
  gstReturnsAvailability: 'regular' | 'nil_returns' | 'not_applicable';
  bankStatementAvailability: '12_months' | '6_months' | 'less_than_6_months';
  approxCibilScore?: string; // 750+, 700-750, 650-700, Below 650, Not sure
  propertyCollateralAvailable: boolean;
  propertyType?: 'residential' | 'commercial' | 'industrial' | 'none';
  approxPropertyMarketValueLakhs?: number;

  // Step 5: Consent & Compliance
  consentContact: boolean;
  consentShareWithLenders: boolean;
  consentTimestamp: string;
  ipAddress?: string;

  // Lead System Fields
  leadSource: LeadSource;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  landingPage?: string;
  referralCode?: string;

  // CRM State
  status: LeadStatus;
  assignedEmployeeId?: string;
  assignedEmployeeName?: string;
  assignedLenderId?: string;
  assignedLenderName?: string;
  lenderApplicationRef?: string;
  sanctionAmountLakhs?: number;
  disbursedAmountLakhs?: number;

  notes: LeadNote[];
  history: LeadStatusHistory[];
  documents: LeadDocument[];
  nextFollowUpDate?: string;
  
  createdAt: string;
  updatedAt: string;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: EmployeeRole;
  isActive: boolean;
  department: string;
  assignedLeadsCount: number;
  createdAt: string;
}

export interface LendingPartner {
  id: string;
  name: string;
  category: 'psu_bank' | 'private_bank' | 'nbfc' | 'fintech';
  productsOffered: LoanProductType[];
  minLoanAmountLakhs: number;
  maxLoanAmountLakhs: number;
  indicativeInterestRateRange: string; // e.g. "13.5% - 18.0% p.a."
  indicativeMinVintageYears: number;
  indicativeMinTurnoverLakhs: number;
  biharDistrictsCovered: string[]; // ['All'] or specific list
  dsaCodeOrRef?: string;
  relationshipStatus: 'active' | 'in_discussion' | 'inactive';
  spocName: string;
  spocContact: string;
  spocEmail: string;
  internalNotes?: string;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  author: string;
  coverImage: string;
  seoTitle: string;
  seoDescription: string;
  readTimeMinutes: number;
  published: boolean;
  publishedAt: string;
  updatedAt: string;
}

export interface SystemSettings {
  companyName: string;
  legalEntityName: string;
  tagline: string;
  dsaRegistrationNote: string;
  headquartersAddress: string;
  city: string;
  state: string;
  pincode: string;
  primaryPhone: string;
  alternatePhone: string;
  whatsappNumber: string;
  supportEmail: string;
  grievanceOfficerName: string;
  grievanceOfficerEmail: string;
  grievanceOfficerPhone: string;
  workingHours: string;

  // Integrations status & settings
  whatsappApi: {
    enabled: boolean;
    provider: 'meta_cloud' | 'gupshup' | 'twilio' | 'wati';
    apiKeyConfigured: boolean;
    templateName: string;
  };
  emailSmtp: {
    enabled: boolean;
    host: string;
    port: number;
    senderEmail: string;
    configured: boolean;
  };
  googleSheetsSync: {
    enabled: boolean;
    spreadsheetId: string;
    configured: boolean;
  };
  metaPixelId?: string;
  googleAnalyticsId?: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  businessName: string;
  businessType: string;
  district: string;
  loanProduct: string;
  sanctionAmountLakhs: number;
  quote: string;
  isPermissioned: boolean;
  isActive: boolean;
  date: string;
}
