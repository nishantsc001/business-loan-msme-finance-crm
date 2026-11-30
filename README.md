# Pragati Business Finance - Business Loan & MSME Finance Portal with Integrated Mini-CRM

A modern, responsive, high-converting Business Loan & MSME Finance web application and lead generation/management system designed for a **Direct Selling Agent (DSA)** headquartered in **Gaya, Bihar**, covering all 38 districts of Bihar.

> **Statutory Intermediary Notice:** Pragati Business Finance operates strictly as a loan facilitator and Direct Selling Agent (DSA). It is **not** a bank, NBFC, or direct lender. All loan applications are evaluated, sanctioned, and disbursed by associated RBI-regulated partner Banks and NBFCs.

---

## 🚀 Key Highlights & Capabilities

### 1. Public Fintech Website
- **Branding & Visual Design:** Professional deep navy blue (`#0B192C` / `#0F2854`) and emerald green (`#059669`) color system, clean typography, rounded cards, and responsive layout.
- **Service Territory:** Gaya Headquarters with operational coverage across all **38 Districts of Bihar** (Patna, Gaya, Muzaffarpur, Bhagalpur, Begusarai, Rohtas, Purnia, Darbhanga, etc.).
- **Loan Products (₹10 Lakh to ₹1 Crore):**
  - **Unsecured Business Loan:** No property collateral required, fast working capital based on turnover & banking.
  - **Secured Business Loan:** Asset-backed facilities with lower interest rates and higher limits.
  - **MSME Business Loan:** Aligned with priority sector lending norms for Udyam-registered enterprises.
  - **Loan Against Property (LAP):** Long tenures up to 10 years (120 months) and lowest monthly EMIs.
- **Dedicated SEO Product Pages:**
  - `/business-loan`
  - `/unsecured-business-loan`
  - `/secured-business-loan`
  - `/msme-loan`
  - `/loan-against-property`
- **Interactive Business Loan EMI Calculator:**
  - Working sliders for Loan Amount (₹10L - ₹1 Crore), Interest Rate (9.5% - 24.0% p.a.), and Tenure (12 - 84 months).
  - Accurate reducing-balance EMI, total interest, and principal-to-interest breakdown.
  - One-click **"Apply with this calculation"** carrying parameters into the enquiry form.
- **Knowledge & Legal Pages:**
  - `/about-us`
  - `/contact` (Gaya HQ + Fraser Road Patna branch)
  - `/blog` & `/blog/[slug]`
  - `/privacy-policy`
  - `/terms-and-conditions`
  - `/disclaimer`
  - `/grievance-redressal`

---

### 2. Advanced 5-Step Business Loan Enquiry Form (`/apply`)
- **Step 1 – Personal Details:** Full name (as per PAN), 10-digit mobile number, email, Bihar district selector (all 38 districts), city/town, preferred contact method (Phone / WhatsApp / Email).
- **Step 2 – Business Details:** Trade name, industry type, constitution (Proprietorship, Partnership, LLP, Pvt Ltd), operating vintage, GST status, annual turnover, monthly banking credit turnover, pincode.
- **Step 3 – Loan Requirements:** Selected product, required amount (₹10L - ₹1 Crore), loan purpose, preferred tenure, existing loan EMI obligations.
- **Step 4 – Financial Profile:** ITR availability (1, 2, 3 years, not filed), GST return regularity, 12-month current account statement availability, CIBIL score range, property collateral availability.
- **Step 5 – Consent & Compliance:**
  - Explicit, un-preselected consent to be contacted.
  - Explicit, un-preselected consent to share data with associated institutional lenders.
  - Anti-fraud security warning: strictly no OTP/passwords ever requested.
- **Post-Submission:**
  - Generates unique reference code (e.g. `BR-2026-00106`).
  - Auto-schedules follow-up task for the credit qualification team.
  - Confirmation page with next steps and Gaya helpline reference.

---

### 3. Integrated Mini-CRM & Admin Dashboard (`/admin/dashboard`)
Protected by role-based authentication (`/admin/login`).

#### A. Executive Dashboard Overview
- Real-time pipeline counters:
  - **Total Leads**, **New Leads**, **Qualified Leads**, **Docs Pending**, **With Lenders**, **Sanctioned**, **Disbursed**, **Rejected / Lost**.
  - **Total Loan Demand (₹ Lakhs)** across active inquiries.
- Recent incoming enquiries table.
- Urgent daily follow-up alerts.

#### B. Full Lead Management CRM (`/admin/dashboard/leads`)
- **Search:** Instant search by Lead ID, Customer Name, Business Name, or Phone.
- **Multi-Filters:** Filter by District (all 38 Bihar districts), Status, Loan Product, and Amount Range.
- **Sort:** Newest first, highest loan amount, lowest loan amount.
- **Lead Profile Drawer / Modal:**
  - Detailed Step 1 to 5 data, IP address, UTM source & campaign tracking.
  - Interactive **Pipeline Status Transition**:
    `New Lead` → `Contacted` → `Interested` → `Qualified` → `Documents Pending` → `Submitted to Lender` → `Under Review` → `Sanctioned` → `Disbursed` (+ `Not Interested`, `Not Eligible`, `Rejected`, `Lost`).
  - Assign lead to sales executives or telecallers.
  - Route lead to associated partner Banks/NBFCs with lender application reference ID.
  - Internal case notes log with author attribution.
  - Full status transition audit history trail.
  - Quick click-to-call and WhatsApp triggers (checking customer consent).
- **Export to CSV:** Authorised download of filtered lead records for reporting.

#### C. Follow-up Management (`/admin/dashboard/followups`)
- View categorized tasks: **Today's Tasks**, **Upcoming**, **Overdue**, **Completed**.
- Direct click-to-call and WhatsApp actions.
- Mark as Complete with outcome remarks.
- Schedule new follow-ups with date, time, and executive assignment.

#### D. Lending Partners / Banks / NBFCs Manager (`/admin/dashboard/partners`)
- Manage associated institutions: SBI SME, HDFC Bank, ICICI Bank, Bajaj Finance, Tata Capital, Piramal Capital, etc.
- Track loan quantum limits, indicative rate ranges, minimum vintage, turnover thresholds, and DSA channel codes.
- Branch SPOC name, designation, and phone.

#### E. Dossier Document Verification (`/admin/dashboard/documents`)
- Standard checklist tracker for PAN, GST filings, 2-3 years ITR, 12M bank statements, Udyam registration, electricity bills, and property chain deeds.
- Document status tagging: `Pending Verification`, `Verified`, `Rejected`.

#### F. Employees & Role-Based Access (`/admin/dashboard/employees`)
- Team roster across roles: `Super Admin`, `Admin`, `Sales Manager`, `Loan Executive`, `Telecaller`.
- Track assigned lead capacities.

#### G. Source Attribution & UTM Analytics (`/admin/dashboard/analytics`)
- Visual conversion funnel across all 5 key stages.
- Lead distribution by Inbound Source (`google_search`, `website`, `facebook`, `whatsapp`, `ca_accountant`, `referral`).
- Financing demand distribution by Loan Product.
- District-wise volume across Bihar commercial clusters.

#### H. Blog & CMS Management (`/admin/dashboard/blog`)
- Author, edit, preview, and publish SEO guides on MSME finance, documentation, and working capital in Bihar.

#### I. Integrations & Statutory Settings (`/admin/dashboard/settings`)
- WhatsApp Business API configuration (Meta Cloud, Gupshup, Wati, Twilio).
- Email SMTP gateway settings.
- Google Analytics (GA4) & Meta Pixel tracking.
- Gaya headquarters address & Grievance Officer details.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 14+ (App Router, Server Components & Route Handlers) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS with custom fintech palette |
| **Icons** | Lucide React |
| **Charts & Metrics** | Native responsive SVGs & CSS metric bars |
| **Storage Engine** | Persistent typed file store (`data/db.json`) with atomic write buffers and PostgreSQL compatibility layer |
| **Authentication** | Secure HTTP-only session cookies with role validation |

---

## 🔑 Default Staff Credentials (Demo & Testing)

| Role | Email | Password |
|---|---|---|
| **Super Admin** | `admin@pragatifinance.in` | `admin123` |
| **Sales Manager** | `pooja@pragatifinance.in` | `admin123` |
| **Loan Executive** | `amitabh@pragatifinance.in` | `admin123` |
| **Telecaller** | `anjali@pragatifinance.in` | `admin123` |

---

## 🏃 Running the Application Locally

1. **Install dependencies:**
   ```bash
   npm.cmd install
   ```

2. **Start the development server:**
   ```bash
   npm.cmd run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for production:**
   ```bash
   npm.cmd run build
   npm.cmd start
   ```

---

## 📁 Project Directory Structure

```
├── data/
│   └── db.json                   # Persistent JSON database with seed data
├── src/
│   ├── app/
│   │   ├── layout.tsx            # Global metadata, header & footer
│   │   ├── globals.css           # Tailwind & typography styling
│   │   ├── page.tsx              # Conversion-optimized Homepage (Hero, Products, Steps, EMI, FAQ)
│   │   ├── apply/                # Multi-step loan enquiry application
│   │   │   ├── page.tsx
│   │   │   └── success/page.tsx  # Confirmation screen with Reference ID
│   │   ├── business-loan/        # Dedicated product page
│   │   ├── unsecured-business-loan/
│   │   ├── secured-business-loan/
│   │   ├── msme-loan/
│   │   ├── loan-against-property/
│   │   ├── emi-calculator/       # Full-page financial calculator
│   │   ├── about-us/             # Gaya headquarters & Bihar coverage
│   │   ├── contact/              # Helplines, Gaya office & grievance contact
│   │   ├── blog/                 # Financial guides & articles
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── privacy-policy/       # Data protection policy
│   │   ├── terms-and-conditions/ # Terms of use
│   │   ├── disclaimer/           # DSA statutory disclosure
│   │   ├── grievance-redressal/  # Nodal officer & resolution matrix
│   │   ├── robots.ts             # SEO robots policy
│   │   ├── sitemap.ts            # Dynamic XML sitemap
│   │   ├── admin/
│   │   │   ├── login/            # Staff authentication
│   │   │   └── dashboard/        # Integrated Mini-CRM & management modules
│   │   │       ├── page.tsx      # Overview metrics & urgent tasks
│   │   │       ├── leads/        # Lead management table, filters, CSV export
│   │   │       ├── followups/    # Daily customer follow-up scheduler
│   │   │       ├── partners/     # Lending partner Banks & NBFCs manager
│   │   │       ├── documents/    # Dossier verification checklist
│   │   │       ├── employees/    # Employee & role access
│   │   │       ├── analytics/    # UTM attribution & funnel charts
│   │   │       ├── blog/         # CMS article editor
│   │   │       └── settings/     # WhatsApp API, SMTP & statutory settings
│   │   └── api/                  # Secure Next.js route handlers
│   ├── components/               # Header, Footer, Calculator, Modals, Badges
│   └── lib/                      # DB engine, Bihar data, types, EMI formulas
```
