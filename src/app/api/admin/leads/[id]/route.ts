import { NextRequest, NextResponse } from 'next/server';
import { getLeadById, updateLead, addLeadNote } from '@/lib/db';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const lead = await getLeadById(params.id);
    if (!lead) {
      return NextResponse.json({ error: 'Lead not found.' }, { status: 404 });
    }
    return NextResponse.json({ success: true, lead });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch lead.' }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const modifierName = body.modifierName || 'Staff Member';
    const modifierId = body.modifierId || 'EMP-STAFF';

    // Check if adding a note
    if (body.action === 'add_note' && body.noteContent) {
      const updated = await addLeadNote(params.id, body.noteContent, modifierName, modifierId);
      if (!updated) return NextResponse.json({ error: 'Lead not found.' }, { status: 404 });
      return NextResponse.json({ success: true, lead: updated });
    }

    // Otherwise standard partial updates (status, assigned employee, lender, follow-up date, etc.)
    const updated = await updateLead(params.id, body.updates || body, modifierName, modifierId);
    if (!updated) {
      return NextResponse.json({ error: 'Lead not found or update failed.' }, { status: 404 });
    }

    return NextResponse.json({ success: true, lead: updated });
  } catch (error) {
    console.error('Error updating lead:', error);
    return NextResponse.json({ error: 'Failed to update lead.' }, { status: 500 });
  }
}
