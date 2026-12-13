
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  LayoutDashboard,
  Building2,
  Heart,
  GitCompareArrows,
  LogOut,
  Map,
} from "lucide-react";

import { useToast } from "@/app/components/ToastProvider";

const navLinks = [
  { name: "Dashboard", href: "/portal/dashboard", icon: LayoutDashboard },
  { name: "Investments", href: "/portal/properties", icon: Building2 },
  { name: "Investment Map", href: "/portal/map", icon: Map },
  { name: "Favourites", href: "/portal/favourites", icon: Heart },
  { name: "Compare", href: "/portal/compare", icon: GitCompareArrows },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const pathname = usePathname();
  const router = useRouter();
  const showToast = useToast();

  async function logout() {
    setLoggingOut(true);

    try {
      await fetch("/api/auth/logout", { method: "POST" });

      router.replace("/login");
      router.refresh();
    } catch {
      showToast("Unable to sign out. Please try again.", "error");
      setLoggingOut(false);
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">

      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">

        <Link href="/dashboard" className="shrink-0">
          <h1 className="heading-font text-3xl text-brand">
            Knight Frank
          </h1>
          <p className="mt-0.5 text-[9px] tracking-[0.23em] text-gray-500">
            GLOBAL INVESTMENT PORTAL
          </p>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition hover:text-brand ${
                  active ? "text-brand" : "text-gray-600"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <div className="flex items-center gap-2 border-l border-gray-200 pl-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/10 text-sm font-semibold text-brand">
              KF
            </div>

            <div>
              <p className="text-sm font-semibold">Investor</p>
              <p className="text-xs text-gray-500">Client Account</p>
            </div>
          </div>

          <button
            onClick={logout}
            disabled={loggingOut}
            aria-label="Logout"
            title="Logout"
            className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-brand"
          >
            <LogOut size={19} />
          </button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
          className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 lg:hidden"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {mobileOpen && (
        <div className="border-t border-gray-200 bg-white px-5 py-5 lg:hidden">

          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium ${
                    pathname === link.href
                      ? "bg-brand/5 text-brand"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <Icon size={19} />
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <button
            onClick={logout}
            disabled={loggingOut}
            className="mt-4 flex w-full items-center gap-3 rounded-lg border-t border-gray-100 px-4 py-4 text-sm text-brand"
          >
            <LogOut size={19} />
            Sign Out
          </button>

        </div>
      )}
    </header>
  );
}
