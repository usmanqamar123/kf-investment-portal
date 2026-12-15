
import Link from "next/link";
import { Building2, LayoutDashboard, LogOut } from "lucide-react";

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#f7f7f7]">

      {/* Admin Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">

          <Link href="/admin" className="flex items-center gap-3">
            <Building2 className="text-[#d0103a]" size={27} />

            <div>
              <p className="text-lg font-semibold text-gray-900">
                KNIGHT FRANK
              </p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
                Administration
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-5">
            <Link
              href="/admin"
              className="hidden items-center gap-2 text-sm text-gray-600 hover:text-[#d0103a] sm:flex"
            >
              <LayoutDashboard size={17} />
              Dashboard
            </Link>

            <Link
              href="/portal/dashboard"
              className="text-sm text-gray-600 hover:text-[#d0103a]"
            >
              Investor Portal
            </Link>
          </div>

        </div>
      </header>

      {/* Admin Content */}
      {children}

      {/* Admin Footer */}
      <footer className="border-t border-gray-200 bg-white px-5 py-5 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} Knight Frank. Administration Portal
      </footer>

    </div>
  );
}
