
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";

import PropertyCard from "@/app/components/PropertyCard";
import { useProperties } from "@/app/lib/propertyStore";

export default function FavouritesPage() {
  // Get the latest property inventory.
  const properties = useProperties();

  const [saved, setSaved] = useState([]);

  useEffect(() => {
    function loadSaved() {
      try {
        const savedIds = JSON.parse(
          localStorage.getItem("kf-favourites") || "[]"
        );

        setSaved(
          Array.isArray(savedIds)
            ? savedIds.filter((id) => typeof id === "string")
            : []
        );
      } catch (error) {
        console.error("Unable to load favourites:", error);
        setSaved([]);
      }
    }

    loadSaved();

    window.addEventListener("storage", loadSaved);
    window.addEventListener("kf-favourites-updated", loadSaved);

    return () => {
      window.removeEventListener("storage", loadSaved);
      window.removeEventListener("kf-favourites-updated", loadSaved);
    };
  }, []);

  // Match saved IDs against the latest inventory.
  const savedProperties = properties.filter((property) =>
    saved.includes(String(property.id))
  );

  return (
    <div>
      <div className="mb-10">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-brand">
          Your Shortlist
        </p>

        <h1 className="heading-font text-4xl sm:text-5xl">
          Saved investments
        </h1>

        <p className="mt-4 text-lg text-gray-600">
          Keep track of the investment opportunities you are interested in.
        </p>
      </div>

      {savedProperties.length > 0 ? (
        <>
          <p className="mb-7 text-sm text-gray-500">
            {savedProperties.length} saved opportunities
          </p>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {savedProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="rounded-xl border border-dashed border-gray-300 py-20 text-center">
          <Heart size={40} className="mx-auto text-brand/50" />

          <h2 className="heading-font mt-5 text-2xl">
            No saved investments yet
          </h2>

          <p className="mt-3 text-gray-500">
            Save properties using the heart icon to create your shortlist.
          </p>

          <Link
            href="/portal/properties"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-hover"
          >
            Explore Investments
            <ArrowRight size={18} />
          </Link>
        </div>
      )}
    </div>
  );
}
