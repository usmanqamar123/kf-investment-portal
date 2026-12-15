
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Heart,
  GitCompareArrows,
  Map,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Headset,
  MessageCircle,
} from "lucide-react";

const navLinks = [
  { name: "Dashboard", href: "/portal/dashboard", icon: LayoutDashboard },
  { name: "Investments", href: "/portal/properties", icon: Building2 },
  { name: "Recommendations", href: "/portal/recommendations", icon: Sparkles },
  { name: "Investment Map", href: "/portal/map", icon: Map },
  { name: "Favourites", href: "/portal/favourites", icon: Heart },
  { name: "Compare", href: "/portal/compare", icon: GitCompareArrows },
];

const supportLinks = [
  { name: "Contact Advisory Team", href: "/portal/contact", icon: Headset },
  {
    name: "Email Support",
    href: "mailto:investments@knightfrank.com",
    icon: MessageCircle,
  },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const pathname = usePathname();

  function isActive(href) {
    if (href === "/portal") return pathname === "/portal";

    return (
      href.startsWith("/portal/") &&
      (pathname === href || pathname.startsWith(`${href}/`))
    );
  }

  function renderLinks(links, isMobile = false) {
    return links.map((link) => {
      const Icon = link.icon;
      const active = isActive(link.href);
      const isExternal = link.href.startsWith("mailto:");
      const isCollapsed = collapsed && !isMobile;

      const className = `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
        active
          ? "bg-brand/10 text-brand"
          : "text-gray-600 hover:bg-gray-100 hover:text-brand"
      } ${isCollapsed ? "justify-center" : ""}`;

      const content = (
        <>
          <Icon size={20} className="shrink-0" />
          {!isCollapsed && <span>{link.name}</span>}
        </>
      );

      if (isExternal) {
        return (
          <Link
            key={link.href}
            href={link.href}
            title={isCollapsed ? link.name : undefined}
            className={className}
          >
            {content}
          </Link>
        );
      }

      return (
        <Link
          key={link.href}
          href={link.href}
          onClick={() => setMobileOpen(false)}
          title={isCollapsed ? link.name : undefined}
          className={className}
        >
          {content}
        </Link>
      );
    });
  }

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`sticky top-20 hidden h-[calc(100vh-5rem)] shrink-0 flex-col border-r border-gray-200 bg-white transition-all duration-300 lg:flex ${
          collapsed ? "w-[76px]" : "w-[260px]"
        }`}
      >
        <div className="flex items-center justify-between border-b border-gray-100 p-4">
          {!collapsed && (
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-400">
              Investment Workspace
            </p>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-brand"
          >
            {collapsed ? (
              <ChevronRight size={19} />
            ) : (
              <ChevronLeft size={19} />
            )}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3">
          <div className="mb-6">
            {!collapsed && (
              <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-400">
                General
              </p>
            )}

            <nav className="flex flex-col gap-1.5">
              {renderLinks(navLinks)}
            </nav>
          </div>

          <div className="border-t border-gray-100 pt-5">
            {!collapsed && (
              <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-400">
                Help & Support
              </p>
            )}

            <nav className="flex flex-col gap-1.5">
              {renderLinks(supportLinks)}
            </nav>
          </div>
        </div>

        {!collapsed && (
          <div className="border-t border-gray-100 px-5 py-4">
            <p className="text-[11px] leading-5 text-gray-400">
              Global Investment Portal
            </p>
          </div>
        )}
      </aside>

      {/* Mobile Menu Button */}
      <div className="border-b border-gray-200 bg-white px-5 py-3 lg:hidden">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
          aria-label="Toggle sidebar"
        >
          {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          {mobileOpen ? "Close Menu" : "Menu"}
        </button>
      </div>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-black/40"
          />

          <aside className="absolute bottom-0 left-0 top-0 w-[280px] overflow-y-auto bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-200 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                Investment Portal
              </p>

              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-4">
              <div className="mb-6">
                <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-400">
                  Investment Workspace
                </p>

                <nav className="flex flex-col gap-1.5">
                  {renderLinks(navLinks, true)}
                </nav>
              </div>

              <div className="border-t border-gray-100 pt-5">
                <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-400">
                  Help & Support
                </p>

                <nav className="flex flex-col gap-1.5">
                  {renderLinks(supportLinks, true)}
                </nav>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
