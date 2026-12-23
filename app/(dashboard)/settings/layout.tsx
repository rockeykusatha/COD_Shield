"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const settingsNavigation = [
  { label: "Profile", href: "/settings/profile" },
  { label: "Store", href: "/settings/store" },
  { label: "Verification", href: "/settings/verification" },
  { label: "Notifications", href: "/settings/notifications" },
  { label: "Integrations", href: "/settings/integrations" },
  { label: "Security", href: "/settings/security" },
  { label: "Risk Rules", href: "/settings/risk-rules" },
  { label: "Team & Permissions", href: "/settings/team" },
  { label: "Billing", href: "/settings/billing" },
  { label: "Advanced/API", href: "/settings/advanced" },
];

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-[calc(100vh-56px)] flex-col bg-slate-100 md:flex-row">
      <aside className="w-full shrink-0 border-b border-slate-200 bg-white md:w-56 md:border-b-0 md:border-r">
        <h2 className="mb-3 hidden px-3 pt-4 text-xs font-semibold uppercase tracking-wide text-slate-400 md:block">
          Settings
        </h2>

        <nav className="flex gap-1 overflow-x-auto p-3 md:block md:space-y-1 md:p-4" aria-label="Settings">
          {settingsNavigation.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm transition md:block ${
                  isActive
                    ? "bg-slate-100 font-medium text-slate-900"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
