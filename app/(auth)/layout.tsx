import type { Metadata } from 'next';
import '../globals.css';

export const metadata: Metadata = {
  title: 'COD Shield',
  description: 'Secure COD order verification and account access.',
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
