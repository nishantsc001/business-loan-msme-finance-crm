import { NextRequest, NextResponse } from 'next/server';
import { deletePartner, getAllPartners, savePartner } from '@/lib/db';
import { LendingPartner, LoanProductType } from '@/lib/types';

export const dynamic = 'force-dynamic';

const VALID_CATEGORIES = new Set<LendingPartner['category']>([
  'psu_bank',
  'private_bank',
  'nbfc',
  'fintech',
]);

export async function GET() {
  try {
    const partners = await getAllPartners();
    return NextResponse.json({ success: true, partners });
  } catch (error) {
    console.error('Error fetching partners:', error);
    return NextResponse.json({ error: 'Failed to fetch partners' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = typeof body.name === 'string' ? body.name.trim() : '';

    if (!name) {
      return NextResponse.json(
        { error: 'Institution / Bank / NBFC name is required.' },
        { status: 400 }
      );
    }

    const category: LendingPartner['category'] = VALID_CATEGORIES.has(body.category)
      ? body.category
      : 'nbfc';

    const minAmountRaw = Number(body.minLoanAmountLakhs);
    const maxAmountRaw = Number(body.maxLoanAmountLakhs);
    const minLoanAmountLakhs = Number.isFinite(minAmountRaw) && minAmountRaw >= 1 ? minAmountRaw : 10;
    const maxLoanAmountLakhs =
      Number.isFinite(maxAmountRaw) && maxAmountRaw >= minLoanAmountLakhs
        ? maxAmountRaw
        : Math.max(minLoanAmountLakhs, 100);

    const minVintageRaw = Number(body.indicativeMinVintageYears);
    const minTurnoverRaw = Number(body.indicativeMinTurnoverLakhs);

    const productsOffered: LoanProductType[] =
      Array.isArray(body.productsOffered) && body.productsOffered.length > 0
        ? body.productsOffered
        : ['unsecured_business_loan', 'msme_loan'];

    const rateText =
      typeof body.indicativeInterestRateRange === 'string' && body.indicativeInterestRateRange.trim()
        ? body.indicativeInterestRateRange.trim()
        : typeof body.indicativeRoiRange === 'string' && body.indicativeRoiRange.trim()
          ? body.indicativeRoiRange.trim()
          : '11.5% - 16.5% p.a.';

    const partner: LendingPartner = {
      id: typeof body.id === 'string' && body.id.trim() ? body.id.trim() : `LP-${Date.now()}`,
      name,
      category,
      productsOffered,
      minLoanAmountLakhs,
      maxLoanAmountLakhs,
      indicativeInterestRateRange: rateText,
      indicativeMinVintageYears: Number.isFinite(minVintageRaw) && minVintageRaw >= 0 ? minVintageRaw : 2,
      indicativeMinTurnoverLakhs: Number.isFinite(minTurnoverRaw) && minTurnoverRaw >= 0 ? minTurnoverRaw : 40,
      biharDistrictsCovered:
        Array.isArray(body.biharDistrictsCovered) && body.biharDistrictsCovered.length > 0
          ? body.biharDistrictsCovered
          : ['All'],
      spocName: typeof body.spocName === 'string' ? body.spocName.trim() : '',
      spocContact: typeof body.spocContact === 'string' ? body.spocContact.trim() : '',
      spocEmail: typeof body.spocEmail === 'string' ? body.spocEmail.trim() : '',
      dsaCodeOrRef: typeof body.dsaCodeOrRef === 'string' ? body.dsaCodeOrRef.trim() : '',
      relationshipStatus:
        body.relationshipStatus === 'inactive' || body.relationshipStatus === 'in_discussion'
          ? body.relationshipStatus
          : 'active',
      internalNotes: typeof body.internalNotes === 'string' ? body.internalNotes.trim() : '',
      createdAt:
        typeof body.createdAt === 'string' && body.createdAt.trim()
          ? body.createdAt.trim()
          : new Date().toISOString(),
    };

    const saved = await savePartner(partner);
    return NextResponse.json({ success: true, partner: saved });
  } catch (error) {
    console.error('Error saving partner:', error);
    return NextResponse.json({ error: 'Failed to save partner' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const id = req.nextUrl.searchParams.get('id')?.trim();
    if (!id) {
      return NextResponse.json({ error: 'Partner ID is required' }, { status: 400 });
    }
    const deleted = await deletePartner(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Partner not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, deletedId: id });
  } catch (error) {
    console.error('Error deleting partner:', error);
    return NextResponse.json({ error: 'Failed to delete partner' }, { status: 500 });
  }
}
