
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import Image from "next/image";

import { useToast } from "@/app/components/ToastProvider";

export default function Header() {
  const router = useRouter();
  const showToast = useToast();

  async function logout() {
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      router.replace("/login");
      router.refresh();
    } catch {
      showToast("Unable to sign out. Please try again.", "error");
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">

        <Link href="/portal/dashboard" className="flex shrink-0 flex-col justify-center py-1">
  <Image
    src="/Logo.png"
    alt="Knight Frank"
    width={200}
    height={60}
    priority
    className="h-auto w-[135px] object-contain sm:w-[145px]"
  />
</Link>

        <div className="flex items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2 border-l border-gray-200 pl-3 sm:pl-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/10 text-sm font-semibold text-brand">
              KF
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-semibold">Investor</p>
              <p className="text-xs text-gray-500">Client Account</p>
            </div>
          </div>

          <button
            onClick={logout}
            aria-label="Logout"
            title="Logout"
            className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-brand"
          >
            <LogOut size={19} />
          </button>
        </div>

      </div>
    </header>
  );
}
