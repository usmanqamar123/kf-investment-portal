
"use client";

import dynamic from "next/dynamic";

const InvestmentMap = dynamic(
  () => import("@/app/components/InvestmentMap"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[600px] items-center justify-center rounded-2xl border border-gray-200 bg-gray-50">
        <p className="text-sm text-gray-500">
          Loading investment map...
        </p>
      </div>
    ),
  }
);

export default function InvestmentMapLoader() {
  return <InvestmentMap />;
}
