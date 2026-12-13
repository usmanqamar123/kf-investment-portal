
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";

import PropertyCard from "@/app/components/PropertyCard";
import { properties } from "@/app/lib/properties";

export default function RecentlyViewedProperties() {
  const [recentProperties, setRecentProperties] = useState([]);

 useEffect(() => {
  let animationFrame;

  try {
    const savedIds = JSON.parse(
      localStorage.getItem("kf_recently_viewed") || "[]"
    );

    if (!Array.isArray(savedIds)) return;

    const viewedProperties = savedIds
      .filter((id) => typeof id === "string")
      .map((id) => properties.find((property) => property.id === id))
      .filter(Boolean);

    animationFrame = requestAnimationFrame(() => {
      setRecentProperties(viewedProperties);
    });
  } catch (error) {
    console.error("Unable to load recently viewed properties:", error);
  }

  return () => {
    if (animationFrame) {
      cancelAnimationFrame(animationFrame);
    }
  };
}, []);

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
          href="/properties"
          className="flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover"
        >
          Explore All
          <ArrowRight size={18} />
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {recentProperties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </section>
  );
}
