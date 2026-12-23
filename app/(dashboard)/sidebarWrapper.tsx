"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutGrid,
  Megaphone,
  Settings,
  BarChart3,
  Users,
  Menu,
  X,
  LogOut,
  type LucideIcon,
} from "lucide-react";

type NavItem = { label: string; icon: LucideIcon; href: string };

const nav: NavItem[] = [
  { label: "Dashboard", icon: LayoutGrid, href: "/" },
  { label: "Orders", icon: Users, href: "/orders" },
  { label: "Analytics", icon: BarChart3, href: "/analytics" },
  { label: "Import", icon: Megaphone, href: "/import" },
  { label: "Settings", icon: Settings, href: "/settings" },
];

export default function SidebarWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handelLogout= ()=>{
    setIsOpen(false);
    // if session is to be add 
    router.push("/login")
  };

  return (
    <div className="flex min-h-screen w-full">
      {/* Dark overlay on mobile when menu is open */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-screen w-60 shrink-0 flex-col justify-between overflow-y-auto bg-[#0b1426] px-3 text-slate-300 transition-transform duration-200 ease-in-out lg:sticky lg:top-0 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="-mx-3 mb-3.5 flex items-center justify-between border-b border-slate-800 px-3 pb-4 pt-[18px] text-xl text-white">
          <span>COD Shield</span>
          {/* Close button (mobile/tablet only) */}
          <button
            onClick={() => setIsOpen(false)}
            className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Main" className="space-y-1.5">
          {nav.map(({ label, icon: Icon, href }) => {
            const isActive =
              pathname === href ||
              (href !== "/" && pathname.startsWith(`${href}/`));
            return (
              <Link
                key={label}
                href={href}
                onClick={() => setIsOpen(false)}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[12.5px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 ${
                  isActive ? "bg-slate-700/60 text-white" : "hover:bg-slate-800"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Logout button at bottom */}
        <div className="mt-auto border-t border-slate-800 py-3">
          <button
          onClick={handelLogout}
          className="flex w-full items-center gap-2.5 py-2 text-[12.5px] text-red-400 transition-colors hover:bg-red-500/10 hover:text-red-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Mobile Header (hidden on lg screens and up) */}
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900 lg:hidden">
          <button
            onClick={() => setIsOpen(true)}
            className="rounded-md p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label="Open sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="font-semibold text-slate-900 dark:text-white">
            COD Shield
          </span>
        </header>

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
