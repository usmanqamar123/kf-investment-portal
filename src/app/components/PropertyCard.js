
"use client";

import Link from "next/link";
import { useCallback, useSyncExternalStore } from "react";

import {
  Heart,
  MapPin,
  ArrowUpRight,
  Ruler,
  GitCompareArrows,
} from "lucide-react";

import { formatMoney, formatSize } from "@/app/lib/properties";
import { useToast } from "@/app/components/ToastProvider";
import Image from "next/image";

// Read IDs from localStorage safely.
function readIds(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

// Server snapshot: nothing is saved during server rendering.
function getServerSnapshot() {
  return false;
}

export default function PropertyCard({ property }) {
  const showToast = useToast();

  // Subscribe to favourite changes.
  const subscribeFavourites = useCallback((callback) => {
    window.addEventListener("kf-favourites-updated", callback);

    return () => {
      window.removeEventListener("kf-favourites-updated", callback);
    };
  }, []);

  // Subscribe to comparison changes.
  const subscribeCompare = useCallback((callback) => {
    window.addEventListener("kf-compare-updated", callback);

    return () => {
      window.removeEventListener("kf-compare-updated", callback);
    };
  }, []);

  // Check whether this property is saved.
  const getSavedSnapshot = useCallback(() => {
    return readIds("kf-favourites").includes(property.id);
  }, [property.id]);

  // Check whether this property is being compared.
  const getComparedSnapshot = useCallback(() => {
    return readIds("kf-compare").includes(property.id);
  }, [property.id]);

  const saved = useSyncExternalStore(
    subscribeFavourites,
    getSavedSnapshot,
    getServerSnapshot
  );

  const compared = useSyncExternalStore(
    subscribeCompare,
    getComparedSnapshot,
    getServerSnapshot
  );

  // Add or remove favourite.
  function toggleFavourite() {
    const existing = readIds("kf-favourites");

    const updated = saved
      ? existing.filter((id) => id !== property.id)
      : [...new Set([...existing, property.id])];

    localStorage.setItem(
      "kf-favourites",
      JSON.stringify(updated)
    );

    window.dispatchEvent(new Event("kf-favourites-updated"));

    showToast(
      saved
        ? "Removed from saved investments."
        : "Added to saved investments."
    );
  }

  // Add or remove comparison.
  function toggleCompare() {
    const existing = readIds("kf-compare");

    if (compared) {
      const updated = existing.filter((id) => id !== property.id);

      localStorage.setItem("kf-compare", JSON.stringify(updated));

      window.dispatchEvent(new Event("kf-compare-updated"));

      showToast("Removed from comparison.");
      return;
    }

    if (existing.length >= 3) {
      showToast(
        "You can compare a maximum of three properties.",
        "error"
      );
      return;
    }

    const updated = [...new Set([...existing, property.id])];

    localStorage.setItem("kf-compare", JSON.stringify(updated));

    window.dispatchEvent(new Event("kf-compare-updated"));

    showToast("Investment added to comparison.");
  }

  return (
    <article className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl">

<div className="relative h-60 overflow-hidden bg-gray-100">
  {property.image &&
  property.image !== "Image not found" &&
  property.image.trim() !== "" ? (
    <Image
      src={property.image}
      alt={property.name || "Investment property"}
      width={500}
      height={500}
      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      onError={(event) => {
        event.currentTarget.style.display = "none";
      }}
    />
  ) : (
    <div className="flex h-full w-full items-center justify-center bg-gray-100 text-sm text-gray-400">
      Image not available
    </div>
  )}

        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 shadow">
          {property.assetClass}
        </span>

        <button
          onClick={toggleFavourite}
          aria-label={saved ? "Remove favourite" : "Add favourite"}
          className="absolute right-4 top-4 rounded-full bg-white p-2.5 shadow hover:text-brand"
        >
          <Heart
            size={19}
            className={
              saved
                ? "fill-brand text-brand"
                : "text-gray-600"
            }
          />
        </button>

      </div>

      <div className="p-5">

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <MapPin size={15} className="text-brand" />
          {property.city}, {property.country}
        </div>

        <Link href={`/portal/properties/${property.id}`}>
          <h3 className="heading-font mt-3 text-2xl leading-snug hover:text-brand">
            {property.name}
          </h3>
        </Link>

        <div className="mt-5 grid grid-cols-2 gap-4 border-y border-gray-100 py-4">

          <div>
            <p className="text-xs text-gray-500">Asking Price</p>
            <p className="mt-1 font-semibold">
              {formatMoney(property.price)}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Net Yield</p>
            <p className="mt-1 font-semibold text-green-700">
              {property.yield}%
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Net Income</p>
            <p className="mt-1 font-semibold">
              {formatMoney(property.income)}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Property Size</p>
            <p className="mt-1 flex items-center gap-1 font-semibold">
              <Ruler size={14} />
  <span>GLA / NLA: {formatSize(property.size)}</span>
            </p>
          </div>

        </div>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-xs text-gray-500">
            {property.tenure}
          </span>

          <Link
            href={`/portal/properties/${property.id}`}
            className="flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover"
          >
            View Opportunity
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <button
          onClick={toggleCompare}
          className="mt-4 flex items-center gap-2 text-xs font-semibold text-gray-600 hover:text-brand"
        >
          <GitCompareArrows size={16} />
          {compared ? "Remove from Compare" : "Add to Compare"}
        </button>

      </div>
    </article>
  );
}
