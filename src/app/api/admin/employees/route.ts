import { NextRequest, NextResponse } from 'next/server';
import { getAllEmployees, saveEmployee } from '@/lib/db';

export async function GET() {
  try {
    const employees = await getAllEmployees();
    return NextResponse.json({ success: true, employees });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch employees' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const employee = await saveEmployee({
      ...body,
      id: body.id || `EMP-${Date.now()}`,
      assignedLeadsCount: body.assignedLeadsCount || 0,
      createdAt: body.createdAt || new Date().toISOString()
    });
    return NextResponse.json({ success: true, employee });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save employee' }, { status: 500 });
  }
}
