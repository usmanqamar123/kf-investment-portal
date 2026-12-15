
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LockKeyhole, ArrowRight } from "lucide-react";
import { useToast } from "@/app/components/ToastProvider";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();
  const showToast = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (!response.ok) {
        showToast(result.message, "error");
        return;
      }

      showToast("Login successful. Welcome back!");

      router.replace("/portal/dashboard");
      router.refresh();
    } catch {
      showToast("Unable to connect. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-dvh bg-white lg:h-dvh lg:min-h-0 lg:grid-cols-2 lg:overflow-hidden">

      {/* Login section */}
      <section className="flex min-h-dvh flex-col justify-center px-6 py-8 sm:px-12 lg:h-dvh lg:min-h-0  lg:px-12 lg:py-6 xl:px-20">

        {/* Logo */}
        <div className="mb-8 lg:mb-7">
          <Image
            src="/Logo.png"
            alt="Knight Frank"
            width={200}
            height={60}
            priority
            className="h-auto w-[180px] sm:w-[200px] lg:w-[190px] object-contain"
          />

          <p className="mt-2 text-xs tracking-[0.25em] text-gray-500">
            GLOBAL INVESTMENT PORTAL
          </p>
        </div>

        {/* Login form */}
        <div className="mx-auto w-full max-w-md">

          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand">
            Investor Access
          </p>

          <h2 className="heading-font text-4xl leading-tight sm:text-5xl">
            Welcome back.
          </h2>

          <p className="mt-3 text-base leading-relaxed text-gray-600 sm:text-lg">
            Access exclusive global real estate investment opportunities.
          </p>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Email address
              </label>

              <input
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-lg border border-gray-300 px-4 py-3.5 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3.5 pr-12 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-brand"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 rounded-lg bg-brand px-6 py-3.5 font-semibold text-white transition hover:bg-brand-hover disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="mt-6 flex items-center gap-2 text-sm text-gray-500">
            <LockKeyhole size={16} />
            Secure investor access
          </div>
        </div>

      </section>

      {/* Background image section */}
      <section className="relative hidden h-dvh overflow-hidden bg-gray-900 lg:block">

        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600"
          alt="Modern commercial skyscrapers"
          width={1600}
          height={1600}
          priority
          className="absolute inset-0 h-full w-full object-cover opacity-75"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20" />

        <div className="absolute bottom-12 left-10 right-10 text-white xl:bottom-16 xl:left-12 xl:right-12">

          <p className="mb-4 text-sm uppercase tracking-[0.3em]">
            Global Perspective. Local Expertise.
          </p>

          <h2 className="heading-font text-4xl leading-tight text-white xl:text-5xl">
            Exceptional opportunities.
            <br />
            Worldwide.
          </h2>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/80 xl:text-lg">
            Discover investment opportunities across the world&apos;s leading
            commercial real estate markets.
          </p>
        </div>

      </section>
    </main>
  );
}
