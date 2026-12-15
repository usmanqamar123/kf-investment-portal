
"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import PropertyCard from "@/app/components/PropertyCard";
import { useProperties } from "@/app/lib/propertyStore";
import {
  DEFAULT_INVESTMENT_PREFERENCES,
} from "@/app/lib/investmentPreferences";

const STORAGE_KEY = "kf_investment_preferences";

function subscribe(callback) {
  if (typeof window === "undefined") {
    return () => {};
  }

  function handleStorage(event) {
    if (event.key === STORAGE_KEY || event.key === null) {
      callback();
    }
  }

  window.addEventListener("storage", handleStorage);
  window.addEventListener(
    "investment-preferences-updated",
    callback
  );

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(
      "investment-preferences-updated",
      callback
    );
  };
}

function getSnapshot() {
  return localStorage.getItem(STORAGE_KEY);
}

function getServerSnapshot() {
  return null;
}

export default function RecommendedForYou() {
  // Get the latest property inventory from the shared store.
  const properties = useProperties();

  // Get saved investment preferences.
  const savedPreferences = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  let preferences = DEFAULT_INVESTMENT_PREFERENCES;

  if (savedPreferences) {
    try {
      preferences = {
        ...DEFAULT_INVESTMENT_PREFERENCES,
        ...JSON.parse(savedPreferences),
      };
    } catch {
      preferences = DEFAULT_INVESTMENT_PREFERENCES;
    }
  }

  // Generate recommendations using the latest inventory.
  const recommended = properties
    .filter((property) => {
      if (property.confidential === true) return false;
      if (property.status === "Archived") return false;

      const matchesRegion =
        preferences.region === "All Regions" ||
        property.region === preferences.region;

      const matchesAsset =
        preferences.assetClass === "All Assets" ||
        property.assetClass === preferences.assetClass;

      const matchesYield =
        Number(property.yield || 0) >=
        Number(preferences.minYield || 0);

      const matchesBudget =
        Number(preferences.maxBudget) === 0 ||
        Number(property.price || 0) <=
          Number(preferences.maxBudget);

      const matchesTenure =
        preferences.tenure === "Any" ||
        property.tenure === preferences.tenure;

      return (
        matchesRegion &&
        matchesAsset &&
        matchesYield &&
        matchesBudget &&
        matchesTenure
      );
    })
    .sort(
      (a, b) =>
        Number(b.yield || 0) - Number(a.yield || 0)
    )
    .slice(0, 3);

  return (
    <section>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-brand">
            <Sparkles size={16} />
            Personalised Investment Discovery
          </div>

          <h2 className="heading-font text-[28px]">
            Recommended for You
          </h2>

          <p className="mt-2 text-gray-500">
            Opportunities matched to your investment preferences.
          </p>
        </div>

        <Link
          href="/portal/recommendations"
          className="flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover"
        >
          View All Recommendations
          <ArrowRight size={18} />
        </Link>
      </div>

      {recommended.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {recommended.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-8 text-center">
          <h3 className="font-semibold text-gray-900">
            No matching investments found
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Adjust your preferences to discover more opportunities.
          </p>

          <Link
            href="/portal/recommendations"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-hover"
          >
            Update Preferences
            <ArrowUpRight size={17} />
          </Link>
        </div>
      )}

      <div className="mt-6 flex flex-col justify-between gap-3 rounded-xl border border-gray-200 bg-gray-50 p-5 sm:flex-row sm:items-center">
        <div>
          <p className="font-semibold text-gray-900">
            Looking for a different investment opportunity?
          </p>

          <p className="mt-1 text-sm text-gray-500">
            Update your preferred region, asset class, yield, budget and tenure.
          </p>
        </div>

        <Link
          href="/portal/recommendations"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover"
        >
          Set Preferences
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}
