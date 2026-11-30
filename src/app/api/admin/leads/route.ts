import { NextRequest, NextResponse } from 'next/server';
import { getAllLeads } from '@/lib/db';
import { Lead, LeadStatus, LoanProductType } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search')?.toLowerCase() || '';
    const status = searchParams.get('status') || '';
    const district = searchParams.get('district') || '';
    const product = searchParams.get('product') || '';
    const minAmount = searchParams.get('minAmount') ? Number(searchParams.get('minAmount')) : 0;
    const maxAmount = searchParams.get('maxAmount') ? Number(searchParams.get('maxAmount')) : 1000;
    const format = searchParams.get('format') || 'json';

    let leads = await getAllLeads();

    // 1. Text Search across name, phone, businessName, id
    if (search) {
      leads = leads.filter(l => 
        l.fullName.toLowerCase().includes(search) ||
        l.mobile.includes(search) ||
        l.businessName.toLowerCase().includes(search) ||
        l.id.toLowerCase().includes(search) ||
        (l.city && l.city.toLowerCase().includes(search))
      );
    }

    // 2. Status Filter
    if (status && status !== 'all') {
      leads = leads.filter(l => l.status === status);
    }

    // 3. District Filter
    if (district && district !== 'all') {
      leads = leads.filter(l => l.district.toLowerCase().includes(district.toLowerCase()));
    }

    // 4. Product Filter
    if (product && product !== 'all') {
      leads = leads.filter(l => l.loanProduct === product);
    }

    // 5. Amount Filter
    if (minAmount > 0 || maxAmount < 1000) {
      leads = leads.filter(l => l.requiredAmountLakhs >= minAmount && l.requiredAmountLakhs <= maxAmount);
    }

    // CSV Export option
    if (format === 'csv') {
      const headers = [
        'Lead ID',
        'Customer Name',
        'Mobile',
        'Email',
        'Business Name',
        'District',
        'City',
        'Business Type',
        'Constitution',
        'Annual Turnover (Lakhs)',
        'Loan Product',
        'Required Amount (Lakhs)',
        'Status',
        'Assigned Employee',
        'Lender Assigned',
        'Lead Source',
        'Created Date'
      ];

      const rows = leads.map(l => [
        `"${l.id}"`,
        `"${l.fullName.replace(/"/g, '""')}"`,
        `"${l.mobile}"`,
        `"${l.email}"`,
        `"${l.businessName.replace(/"/g, '""')}"`,
        `"${l.district}"`,
        `"${l.city || ''}"`,
        `"${l.businessType || ''}"`,
        `"${l.constitution}"`,
        l.annualTurnoverLakhs,
        `"${l.loanProduct}"`,
        l.requiredAmountLakhs,
        `"${l.status}"`,
        `"${l.assignedEmployeeName || 'Unassigned'}"`,
        `"${l.assignedLenderName || 'Not Assigned'}"`,
        `"${l.leadSource}"`,
        `"${new Date(l.createdAt).toLocaleDateString('en-IN')}"`
      ]);

      const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');

      return new NextResponse(csvContent, {
        status: 200,
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="bihar_leads_export_${new Date().toISOString().slice(0, 10)}.csv"`
        }
      });
    }

    return NextResponse.json({
      success: true,
      total: leads.length,
      leads
    });
  } catch (error: any) {
    console.error('Error fetching leads:', error);
    return NextResponse.json({ error: 'Failed to fetch leads.' }, { status: 500 });
  }
}
