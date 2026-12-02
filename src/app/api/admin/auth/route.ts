import { NextRequest, NextResponse } from 'next/server';
import { getAllEmployees } from '@/lib/db';
import { isAuthorizedCrmEmail, CRM_ACCESS_PASSWORD } from '@/lib/auth-config';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
    }

    const cleanEmail = email.toLowerCase().trim();

    // Enforce strict email allowlist
    if (!isAuthorizedCrmEmail(cleanEmail)) {
      return NextResponse.json({ error: 'Unauthorized email address. Access is restricted to authorized personnel only.' }, { status: 401 });
    }

    // Validate CRM access password
    if (password !== CRM_ACCESS_PASSWORD) {
      return NextResponse.json({ error: 'Invalid staff email or password.' }, { status: 401 });
    }

    const employees = await getAllEmployees();
    const employee = employees.find(e => e.email.toLowerCase() === cleanEmail);

    if (!employee) {
      return NextResponse.json({ error: 'Authorized employee profile not found.' }, { status: 401 });
    }

    if (!employee.isActive) {
      return NextResponse.json({ error: 'This employee account has been deactivated.' }, { status: 403 });
    }

    // Set secure session cookie
    const sessionToken = Buffer.from(JSON.stringify({
      id: employee.id,
      name: employee.name,
      email: employee.email,
      role: employee.role,
      loginAt: new Date().toISOString()
    })).toString('base64');

    const response = NextResponse.json({
      success: true,
      user: {
        id: employee.id,
        name: employee.name,
        email: employee.email,
        role: employee.role,
        department: employee.department
      }
    });

    const forwardedProto = req.headers.get('x-forwarded-proto');
    const isHttps = forwardedProto
      ? forwardedProto.split(',')[0].trim() === 'https'
      : req.nextUrl.protocol === 'https:';

    response.cookies.set({
      name: 'pragati_admin_session',
      value: sessionToken,
      httpOnly: true,
      secure: isHttps,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7 // 7 days
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Authentication failed.' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const sessionCookie = req.cookies.get('pragati_admin_session')?.value;
  if (!sessionCookie) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  try {
    const decoded = JSON.parse(Buffer.from(sessionCookie, 'base64').toString('utf-8'));
    if (!decoded.email || !isAuthorizedCrmEmail(decoded.email)) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }
    return NextResponse.json({ authenticated: true, user: decoded });
  } catch {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true, message: 'Logged out successfully.' });
  response.cookies.delete('pragati_admin_session');
  return response;
}
