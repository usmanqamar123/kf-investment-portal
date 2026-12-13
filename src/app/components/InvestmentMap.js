
"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";

import {
  properties,
  regions,
  assetClasses,
  formatMoney,
} from "@/app/lib/properties";

// Load Leaflet components only in the browser.
const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
);

const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);

const CircleMarker = dynamic(
  () => import("react-leaflet").then((mod) => mod.CircleMarker),
  { ssr: false }
);

const Popup = dynamic(
  () => import("react-leaflet").then((mod) => mod.Popup),
  { ssr: false }
);

export default function InvestmentMap() {
  const [selectedRegion, setSelectedRegion] = useState("All Regions");
  const [selectedAsset, setSelectedAsset] = useState("All Assets");


  const filteredProperties = properties.filter((property) => {
    const matchesRegion =
      selectedRegion === "All Regions" ||
      property.region === selectedRegion;

    const matchesAsset =
      selectedAsset === "All Assets" ||
      property.assetClass === selectedAsset;

    return matchesRegion && matchesAsset;
  });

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
            {assetClasses.map((asset) => (
              <option key={asset} value={asset}>
                {asset}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Showing <strong>{filteredProperties.length}</strong> of{" "}
          <strong>{properties.length}</strong> investment opportunities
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

      <div className="h-[600px] w-full overflow-hidden rounded-2xl border border-gray-200">
        <MapContainer
  center={[25, 15]}
  zoom={2}
  minZoom={2}
  maxZoom={18}
  scrollWheelZoom={true}
  className="h-full w-full"
>
  <TileLayer
    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
  />

  {filteredProperties.map((property) => (
    <CircleMarker
      key={property.id}
      center={[property.latitude, property.longitude]}
      radius={9}
      pathOptions={{
        color: "#ffffff",
        weight: 2,
        fillColor: "#d0103a",
        fillOpacity: 1,
      }}
    >
      <Popup>
        <div className="min-w-[190px]">
          <h3 className="font-semibold">{property.name}</h3>
          <p>{property.city}, {property.country}</p>
          <p>Price: {formatMoney(property.price)}</p>
          <p>Net yield: {property.yield}%</p>

          <Link
            href={`/portal/properties/${property.id}`}
            className="mt-3 inline-block font-semibold text-[#d0103a]"
          >
            View Property →
          </Link>
        </div>
      </Popup>
    </CircleMarker>
  ))}
</MapContainer>
      </div>
    </div>
  );
}
