import React from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { AdminLayoutWrapper } from '@/components/AdminLayoutWrapper';
import { isAuthorizedCrmEmail } from '@/lib/auth-config';

export const dynamic = 'force-dynamic';

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = cookies();
  const sessionCookie = cookieStore.get('pragati_admin_session')?.value;

  let isAuthorized = false;
  if (sessionCookie) {
    try {
      const decoded = JSON.parse(Buffer.from(sessionCookie, 'base64').toString('utf-8'));
      if (decoded?.email && isAuthorizedCrmEmail(decoded.email)) {
        isAuthorized = true;
      }
    } catch {
      isAuthorized = false;
    }
  }

  if (!isAuthorized) {
    redirect('/admin/login');
  }

  return (
    <AdminLayoutWrapper>
      {children}
    </AdminLayoutWrapper>
  );
}
