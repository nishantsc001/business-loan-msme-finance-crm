import { NextRequest, NextResponse } from 'next/server';
import { getAllFollowUps, createFollowUp, updateFollowUpStatus } from '@/lib/db';

export async function GET() {
  try {
    const followups = await getAllFollowUps();
    return NextResponse.json({ success: true, followups });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch follow-ups' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const newFu = await createFollowUp(body);
    return NextResponse.json({ success: true, followup: newFu });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create follow-up' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, status, outcome } = await req.json();
    const updated = await updateFollowUpStatus(id, status, outcome);
    if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true, followup: updated });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update follow-up' }, { status: 500 });
  }
}
