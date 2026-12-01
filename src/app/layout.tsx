import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LanguageProvider } from '@/components/LanguageContext';
import { COMPANY_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: `${COMPANY_CONFIG.name} | Business Loans & MSME Finance in Bihar (₹10L - ₹1 Crore)`,
  description: `Facilitating unsecured business loans, MSME finance, and loan against property from ₹10 lakh to ₹1 Crore for enterprises across Gaya, Patna, and all 38 districts of Bihar through multiple associated banks & NBFCs.`,
  keywords: [
    'Business loan Bihar',
    'MSME loan Gaya',
    'Unsecured business loan Patna',
    'Loan against property Bihar',
    'Business loan DSA Gaya',
    'Rice mill finance Bihar',
    'Small business loan Muzaffarpur',
    'Commercial finance Bhagalpur'
  ],
  authors: [{ name: COMPANY_CONFIG.name }],
  openGraph: {
    title: `${COMPANY_CONFIG.name} - Business Loans in Bihar`,
    description: `Explore business financing from ₹10 lakh to ₹1 Crore for working capital, machinery, and business expansion across Bihar.`,
    type: 'website',
    locale: 'en_IN',
    siteName: COMPANY_CONFIG.name,
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased selection:bg-accent-500 selection:text-white">
        <LanguageProvider>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
