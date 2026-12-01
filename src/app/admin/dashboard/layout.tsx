import React from 'react';
import { AdminLayoutWrapper } from '@/components/AdminLayoutWrapper';

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminLayoutWrapper>
      {children}
    </AdminLayoutWrapper>
  );
}
