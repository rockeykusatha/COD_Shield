import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "COD Shield - Order Verification",
};

export default function VerifyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
