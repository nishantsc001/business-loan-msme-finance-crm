import { NextResponse } from 'next/server';
import { getAllLeads } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const leads = await getAllLeads();

    // Summary counts
    const totalLeads = leads.length;
    const newLeads = leads.filter(l => l.status === 'new_lead').length;
    const qualifiedLeads = leads.filter(l => l.status === 'qualified').length;
    const docsPending = leads.filter(l => l.status === 'documents_pending').length;
    const submittedToLender = leads.filter(l => l.status === 'submitted_to_lender' || l.status === 'under_review').length;
    const sanctioned = leads.filter(l => l.status === 'sanctioned').length;
    const disbursed = leads.filter(l => l.status === 'disbursed').length;
    const rejected = leads.filter(l => l.status === 'rejected' || l.status === 'not_eligible' || l.status === 'lost').length;

    // Total loan demand in ₹ Lakhs
    const totalDemandLakhs = leads.reduce((acc, l) => acc + (l.requiredAmountLakhs || 0), 0);
    const totalDisbursedLakhs = leads.reduce((acc, l) => acc + (l.disbursedAmountLakhs || 0), 0);

    // Distribution by Product
    const byProduct: Record<string, number> = {};
    leads.forEach(l => {
      const p = l.loanProduct || 'unsecured_business_loan';
      byProduct[p] = (byProduct[p] || 0) + 1;
    });

    // Distribution by Source
    const bySource: Record<string, number> = {};
    leads.forEach(l => {
      const s = l.leadSource || 'website';
      bySource[s] = (bySource[s] || 0) + 1;
    });

    // Distribution by District
    const byDistrict: Record<string, number> = {};
    leads.forEach(l => {
      const d = l.district.split(' ')[0] || 'Gaya';
      byDistrict[d] = (byDistrict[d] || 0) + 1;
    });

    // Conversion pipeline counts
    const pipelineFunnel = [
      { stage: 'Total Inquiries', count: totalLeads },
      { stage: 'Qualified Leads', count: qualifiedLeads + docsPending + submittedToLender + sanctioned + disbursed },
      { stage: 'Docs & In-Review', count: docsPending + submittedToLender },
      { stage: 'Sanctioned', count: sanctioned + disbursed },
      { stage: 'Disbursed', count: disbursed }
    ];

    return NextResponse.json({
      success: true,
      metrics: {
        totalLeads,
        newLeads,
        qualifiedLeads,
        docsPending,
        submittedToLender,
        sanctioned,
        disbursed,
        rejected,
        totalDemandLakhs,
        totalDisbursedLakhs
      },
      byProduct,
      bySource,
      byDistrict,
      pipelineFunnel
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to compute analytics' }, { status: 500 });
  }
}
