import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { isAuthorizedCrmEmail } from './lib/auth-config';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow authentication endpoint and login page
  if (pathname === '/api/admin/auth' || pathname === '/admin/login') {
    return NextResponse.next();
  }

  const sessionCookie = request.cookies.get('pragati_admin_session')?.value;
  let isValid = false;

  if (sessionCookie) {
    try {
      const jsonStr = atob(sessionCookie);
      const decoded = JSON.parse(jsonStr);
      if (decoded?.email && isAuthorizedCrmEmail(decoded.email)) {
        isValid = true;
      }
    } catch {
      isValid = false;
    }
  }

  if (!isValid) {
    if (pathname.startsWith('/api/admin')) {
      return NextResponse.json({ error: 'Unauthorized CRM access.' }, { status: 401 });
    }
    const loginUrl = new URL('/admin/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/dashboard/:path*', '/api/admin/:path*'],
};
