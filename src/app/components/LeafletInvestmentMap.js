
"use client";

import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import Link from "next/link";

import { formatMoney } from "@/app/lib/properties";

import "leaflet/dist/leaflet.css";

export default function LeafletInvestmentMap({ properties }) {
  const mappedProperties = properties.filter((property) => {
    return (
      Number.isFinite(Number(property.latitude)) &&
      Number.isFinite(Number(property.longitude)) &&
      property.latitude !== null &&
      property.longitude !== null &&
      property.latitude !== "" &&
      property.longitude !== ""
    );
  });

  return (
    <div className="relative h-[600px] w-full overflow-hidden rounded-2xl border border-gray-200">
      <MapContainer
        center={[54.5, -3]}
        zoom={5}
        minZoom={5}
        maxZoom={18}
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {mappedProperties.map((property) => (
          <CircleMarker
            key={property.id}
            center={[Number(property.latitude), Number(property.longitude)]}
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

                <p>
                  Price: {property.priceLabel || formatMoney(property.price)}
                </p>

                <p>Net yield: {property.yield ?? "Not specified"}</p>

                <Link
                  href={`/portal/properties/${property.id}`}
                  className="mt-3 inline-block font-semibold text-[#d0103a]"
                >
                  View Opportunity →
                </Link>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>

      {mappedProperties.length === 0 && (
        <div className="absolute left-1/2 top-4 z-[1000] -translate-x-1/2 rounded-lg bg-white px-4 py-3 text-sm text-gray-700 shadow">
          No opportunities have coordinates yet.
        </div>
      )}
    </div>
  );
}
