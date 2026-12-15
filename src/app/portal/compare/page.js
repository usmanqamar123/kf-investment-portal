
"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { GitCompareArrows, X } from "lucide-react";
import { properties, formatMoney, formatSize } from "@/app/lib/properties";

function subscribeToCompare(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener("kf-compare-change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("kf-compare-change", callback);
  };
}

function getCompareSnapshot() {
  try {
    const stored = JSON.parse(localStorage.getItem("kf-compare") || "[]");
    return Array.isArray(stored) ? JSON.stringify(stored) : "[]";
  } catch {
    return "[]";
  }
}

export default function ComparePage() {
  const selectedSnapshot = useSyncExternalStore(
    subscribeToCompare,
    getCompareSnapshot,
    () => "[]"
  );
  const selected = JSON.parse(selectedSnapshot);

  const selectedProperties = properties.filter((item) =>
    selected.includes(item.id)
  );

  function removeProperty(id) {
    const updated = selected.filter((item) => item !== id);

    localStorage.setItem("kf-compare", JSON.stringify(updated));
    window.dispatchEvent(new Event("kf-compare-change"));
  }

  const rows = [
    ["Location", (p) => `${p.city}, ${p.country}`],
    ["Region", (p) => p.region],
    ["Asset Class", (p) => p.assetClass],
    ["Asking Price", (p) => formatMoney(p.price)],
    ["Net Annual Income", (p) => formatMoney(p.income)],
    ["Net Yield", (p) => `${p.yield}%`],
    ["Property Size", (p) => formatSize(p.size)],
    ["Tenure", (p) => p.tenure],
    ["Availability", (p) => p.status],
  ];

  return (
    <div>

      <div className="mb-10">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-brand">
          Investment Analysis
        </p>

        <h1 className="heading-font text-4xl sm:text-5xl">
          Compare investments
        </h1>

        <p className="mt-4 text-lg text-gray-600">
          Evaluate investment opportunities side by side.
        </p>
      </div>

      {selectedProperties.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 py-20 text-center">

          <GitCompareArrows
            size={40}
            className="mx-auto text-brand/50"
          />

          <h2 className="heading-font mt-5 text-2xl">
            Nothing to compare yet
          </h2>

          <p className="mt-3 text-gray-500">
            Add investment opportunities to your comparison list.
          </p>

          <Link
            href="/portal/properties"
            className="mt-7 inline-block rounded-lg bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-hover"
          >
            Explore Investments
          </Link>

        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-200">

          <table className="w-full min-w-[700px] text-left">

            <thead className="bg-gray-50">
              <tr>
                <th className="w-48 p-5 text-sm font-semibold">
                  Investment Metrics
                </th>

                {selectedProperties.map((property) => (
                  <th key={property.id} className="min-w-56 p-5">

                    <div className="flex items-start justify-between gap-3">

                      <div>
                        <p className="text-xs text-brand">
                          {property.id}
                        </p>

                        <h3 className="heading-font mt-2 text-xl">
                          {property.name}
                        </h3>

                        <p className="mt-2 text-xs text-gray-500">
                          {property.city}, {property.country}
                        </p>
                      </div>

                      <button
                        onClick={() => removeProperty(property.id)}
                        aria-label="Remove property"
                        className="rounded-full p-2 text-gray-400 hover:bg-red-50 hover:text-brand"
                      >
                        <X size={17} />
                      </button>

                    </div>

                    <Link
                      href={`/properties/${property.id}`}
                      className="mt-5 inline-block text-xs font-semibold text-brand hover:text-brand-hover"
                    >
                      View Property →
                    </Link>

                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {rows.map(([label, getValue], index) => (
                <tr
                  key={label}
                  className={index % 2 === 0 ? "bg-white" : "bg-gray-50/70"}
                >
                  <td className="p-5 text-sm font-semibold text-gray-600">
                    {label}
                  </td>

                  {selectedProperties.map((property) => (
                    <td
                      key={property.id}
                      className="p-5 text-sm font-medium"
                    >
                      {getValue(property)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>

          </table>

        </div>
      )}

    </div>
  );
}
