import { NextRequest, NextResponse } from 'next/server';
import { getAllPartners, savePartner } from '@/lib/db';

export async function GET() {
  try {
    const partners = await getAllPartners();
    return NextResponse.json({ success: true, partners });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch partners' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const partner = await savePartner({
      ...body,
      id: body.id || `LP-${Date.now()}`,
      createdAt: body.createdAt || new Date().toISOString()
    });
    return NextResponse.json({ success: true, partner });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save partner' }, { status: 500 });
  }
}
