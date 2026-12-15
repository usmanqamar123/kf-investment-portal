
"use client";

import { useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";

import PropertyCard from "@/app/components/PropertyCard";
import { useProperties } from "@/app/lib/propertyStore";

export default function RecentlyViewedProperties() {
  const properties = useProperties();

  
  const subscribe = (callback) => {
  window.addEventListener("storage", callback);
  window.addEventListener("kf-recently-viewed-updated", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("kf-recently-viewed-updated", callback);
  };
};

const getSnapshot = () =>
  window.localStorage.getItem("kf_recently_viewed") || "[]";

const getServerSnapshot = () => "[]";

const savedIds = useSyncExternalStore(
  subscribe,
  getSnapshot,
  getServerSnapshot
);

const recentProperties = useMemo(() => {
  try {
    const ids = JSON.parse(savedIds);

    if (!Array.isArray(ids)) return [];

    return ids
      .map((id) => properties.find((property) => property.id === id))
      .filter(Boolean);
  } catch {
    return [];
  }
}, [savedIds]);


  if (recentProperties.length === 0) {
    return null;
  }

  return (
    <section>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-brand">
            <Clock3 size={16} />
            Your Activity
          </p>

          <h2 className="heading-font text-[28px]">
            Recently viewed properties
          </h2>

          <p className="mt-2 text-gray-500">
            Continue exploring investment opportunities you viewed earlier.
          </p>
        </div>

        <Link
          href="/portal/properties"
          className="flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover"
        >
          Explore All
          <ArrowRight size={18} />
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {recentProperties.map((property) => (
          <PropertyCard
            key={property.id}
            property={property}
          />
        ))}
      </div>
    </section>
  );
}
