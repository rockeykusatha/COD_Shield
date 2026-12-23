import type { Metadata } from 'next';
import { Suspense } from 'react';
import SidebarWrapper from './sidebarWrapper';
import '../globals.css';

export const metadata: Metadata = {
  title: 'COD Shield — Cash on Delivery Protection & RTO Reduction',
  description: 'Automated COD order verification and AI risk scoring platform.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-100 dark:text-slate-100">
        <Suspense fallback={<div className="min-h-screen bg-slate-100" />}>
          <SidebarWrapper>{children}</SidebarWrapper>
        </Suspense>
      </body>
    </html>
  );
}
