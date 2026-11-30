import { NextRequest, NextResponse } from 'next/server';
import { createLead } from '@/lib/db';
import { LoanProductType, BusinessConstitution, LeadSource } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Validate Personal
    if (!body.fullName || typeof body.fullName !== 'string' || body.fullName.trim().length < 2) {
      return NextResponse.json({ error: 'Please enter a valid full name.' }, { status: 400 });
    }
    const cleanPhone = String(body.mobile || '').replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      return NextResponse.json({ error: 'Please enter a valid 10-digit mobile number.' }, { status: 400 });
    }
    if (!body.district) {
      return NextResponse.json({ error: 'Please select your district in Bihar.' }, { status: 400 });
    }

    // 2. Validate Business
    if (!body.businessName || body.businessName.trim().length < 2) {
      return NextResponse.json({ error: 'Please enter your legal business or trade name.' }, { status: 400 });
    }

    // 3. Validate Loan Amount
    const amount = Number(body.requiredAmountLakhs);
    if (!amount || amount < 10 || amount > 100) {
      return NextResponse.json({ error: 'Loan amount must be between ₹10 Lakh and ₹1 Crore.' }, { status: 400 });
    }

    // 4. Validate Consent
    if (!body.consentContact) {
      return NextResponse.json({ error: 'Consent to contact you regarding your loan enquiry is required.' }, { status: 400 });
    }
    if (!body.consentShareWithLenders) {
      return NextResponse.json({ error: 'Consent to share information with associated institutional lenders is required for loan evaluation.' }, { status: 400 });
    }

    // Capture IP Address & Timestamps
    const forwardedFor = req.headers.get('x-forwarded-for');
    const ipAddress = forwardedFor ? forwardedFor.split(',')[0].trim() : '127.0.0.1';

    // Map & Save Lead
    const newLead = await createLead({
      fullName: body.fullName.trim(),
      mobile: cleanPhone,
      email: (body.email || '').trim().toLowerCase(),
      district: body.district,
      city: (body.city || '').trim(),
      preferredContactMethod: body.preferredContactMethod || 'phone',

      businessName: body.businessName.trim(),
      businessType: body.businessType || 'Other Commercial Enterprise',
      constitution: (body.constitution as BusinessConstitution) || 'proprietorship',
      businessVintageYears: Number(body.businessVintageYears) || 2,
      gstStatus: body.gstStatus || 'registered',
      annualTurnoverLakhs: Number(body.annualTurnoverLakhs) || 40,
      monthlyTurnoverLakhs: Number(body.monthlyTurnoverLakhs) || (Number(body.annualTurnoverLakhs) ? Number(body.annualTurnoverLakhs) / 12 : 3.5),
      pincode: String(body.pincode || '823001').slice(0, 6),

      loanProduct: (body.loanProduct as LoanProductType) || 'unsecured_business_loan',
      requiredAmountLakhs: amount,
      loanPurpose: body.loanPurpose || 'Working Capital & Inventory',
      preferredTenureMonths: Number(body.preferredTenureMonths) || 36,
      existingLoans: Boolean(body.existingLoans),
      existingMonthlyEmi: Number(body.existingMonthlyEmi) || 0,

      itrAvailability: body.itrAvailability || '2_years',
      gstReturnsAvailability: body.gstReturnsAvailability || 'regular',
      bankStatementAvailability: body.bankStatementAvailability || '12_months',
      approxCibilScore: body.approxCibilScore || '700 - 750',
      propertyCollateralAvailable: Boolean(body.propertyCollateralAvailable),
      propertyType: body.propertyType || 'none',
      approxPropertyMarketValueLakhs: Number(body.approxPropertyMarketValueLakhs) || 0,

      consentContact: true,
      consentShareWithLenders: true,
      consentTimestamp: new Date().toISOString(),
      ipAddress,

      leadSource: (body.leadSource as LeadSource) || 'website',
      utmSource: body.utmSource || '',
      utmMedium: body.utmMedium || '',
      utmCampaign: body.utmCampaign || '',
      landingPage: body.landingPage || '/apply',
      referralCode: body.referralCode || '',

      status: 'new_lead',
      assignedEmployeeId: 'EMP-004',
      assignedEmployeeName: 'Anjali Mishra'
    });

    return NextResponse.json({
      success: true,
      message: 'Loan application submitted successfully.',
      leadId: newLead.id,
      lead: {
        id: newLead.id,
        fullName: newLead.fullName,
        businessName: newLead.businessName,
        requiredAmountLakhs: newLead.requiredAmountLakhs,
        district: newLead.district,
        createdAt: newLead.createdAt
      }
    });

  } catch (error: any) {
    console.error('Error submitting enquiry:', error);
    return NextResponse.json({ error: 'Internal server error while recording enquiry.' }, { status: 500 });
  }
}
