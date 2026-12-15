
"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";

import {
  regions,
  assetClasses,
  formatMoney,
} from "@/app/lib/properties";

import { useProperties } from "@/app/lib/propertyStore";

// Load the complete Leaflet map together, only in the browser.
const LeafletMap = dynamic(
  () => import("./LeafletInvestmentMap"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[600px] items-center justify-center rounded-2xl border border-gray-200 bg-gray-50 text-sm text-gray-500">
        Loading investment map...
      </div>
    ),
  }
);

export default function InvestmentMap() {
  const properties = useProperties();

  const [selectedRegion, setSelectedRegion] = useState("All Regions");
  const [selectedAsset, setSelectedAsset] = useState("All Assets");

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesRegion =
        selectedRegion === "All Regions" ||
        property.region === selectedRegion;

      const matchesAsset =
        selectedAsset === "All Assets" ||
        property.assetClass === selectedAsset;

      return matchesRegion && matchesAsset;
    });
  }, [properties, selectedRegion, selectedAsset]);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 rounded-xl border border-gray-200 p-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Filter by Region
          </label>

          <select
            value={selectedRegion}
            onChange={(event) => setSelectedRegion(event.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-brand"
          >
            <option value="All Regions">All Regions</option>

            {regions.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Filter by Asset Class
          </label>

          <select
            value={selectedAsset}
            onChange={(event) => setSelectedAsset(event.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-brand"
          >
            <option value="All Assets">All Assets</option>

            {assetClasses
              .filter((asset) => asset !== "All Assets")
              .map((asset) => (
                <option key={asset} value={asset}>
                  {asset}
                </option>
              ))}
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Showing <strong>{filteredProperties.length}</strong> investment opportunities
        </p>

        <button
          type="button"
          onClick={() => {
            setSelectedRegion("All Regions");
            setSelectedAsset("All Assets");
          }}
          className="text-sm font-semibold text-brand hover:text-brand-hover"
        >
          Clear filters
        </button>
      </div>

      <LeafletMap properties={filteredProperties} />
    </div>
  );
}
