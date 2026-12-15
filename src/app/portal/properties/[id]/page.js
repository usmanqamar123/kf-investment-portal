
"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  Ruler,
  Wallet,
  TrendingUp,
  Building2,
  Download,
} from "lucide-react";
import Image from "next/image";

import {
  formatMoney,
  formatSize,
} from "@/app/lib/properties";

import { useProperties } from "@/app/lib/propertyStore";
import { getMemorandum } from "@/app/lib/memorandumStore";
import RecentlyViewedTracker from "@/app/components/RecentlyViewedTracker";

// Detect when the browser has hydrated.
const subscribeToHydration = () => () => {};
const getHydrationSnapshot = () => true;
const getServerHydrationSnapshot = () => false;

export default function PropertyDetailsPage() {
  const params = useParams();
  const allProperties = useProperties();

  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState("");

  const isHydrated = useSyncExternalStore(
    subscribeToHydration,
    getHydrationSnapshot,
    getServerHydrationSnapshot
  );

  const id = decodeURIComponent(params.id);

  const property = allProperties.find(
    (item) => String(item.id) === String(id)
  );

  async function handleDownloadMemorandum() {
    if (isDownloading) return;

    setIsDownloading(true);
    setDownloadError("");

    try {
      let pdfBlob;
      let fileName;

      // First, check whether an actual uploaded PDF exists in IndexedDB.
      const memorandum = await getMemorandum(property.id);

      if (memorandum?.file) {
        pdfBlob = memorandum.file;
        fileName =
          memorandum.name ||
          `${property.id}-Investment-Memorandum.pdf`;
      } else {
        // Fallback for original sample properties:
        // use the existing API to generate a memorandum.
       const response = await fetch(
  `/api/properties/${encodeURIComponent(property.id)}/memorandum`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      property,
    }),
  }
);

        if (!response.ok) {
          let message = "No Investment Memorandum is available for this property.";

          try {
            const result = await response.json();
            message = result.error || message;
          } catch {
            // Keep the default message.
          }

          throw new Error(message);
        }

        pdfBlob = await response.blob();

        fileName = `${property.id}-Investment-Memorandum.pdf`;
      }

      if (!(pdfBlob instanceof Blob) || pdfBlob.size === 0) {
        throw new Error("The Investment Memorandum file is invalid.");
      }

      // Trigger the browser download.
      const downloadUrl = URL.createObjectURL(pdfBlob);
      const downloadLink = document.createElement("a");

      downloadLink.href = downloadUrl;
      downloadLink.download = fileName;

      document.body.appendChild(downloadLink);
      downloadLink.click();
      downloadLink.remove();

      window.setTimeout(() => {
        URL.revokeObjectURL(downloadUrl);
      }, 1000);

    } catch (error) {
      console.error("Memorandum download error:", error);

      setDownloadError(
        error.message ||
          "Unable to download the Investment Memorandum."
      );
    } finally {
      setIsDownloading(false);
    }
  }

  if (!property) {
    return (
      <main className="py-20 text-center">
        {!isHydrated ? (
          <p className="text-gray-500">
            Loading property information...
          </p>
        ) : (
          <>
            <h1 className="heading-font text-3xl">
              Property not found
            </h1>

            <Link
              href="/portal/properties"
              className="mt-5 inline-block font-semibold text-brand hover:text-brand-hover"
            >
              Back to Investments
            </Link>
          </>
        )}
      </main>
    );
  }

  const metrics = [
    {
      label: "Asking Price",
      value: formatMoney(property.price),
      icon: Wallet,
    },
    {
      label: "Net Annual Income",
      value: formatMoney(property.income),
      icon: TrendingUp,
    },
    {
      label: "Net Yield",
      value: `${property.yield}%`,
      icon: Building2,
    },
    {
      label: "GLA / NLA",
      value: formatSize(property.size),
      icon: Ruler,
    },
  ];

  const highlights = Array.isArray(property.highlights)
    ? property.highlights
    : [];

  return (
    <div>
      <RecentlyViewedTracker propertyId={property.id} />

      <Link
        href="/portal/properties"
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover"
      >
        <ArrowLeft size={18} />
        Back to Investments
      </Link>

      {/* Property image */}
      <section className="relative h-[320px] overflow-hidden rounded-2xl bg-gray-100 sm:h-[480px]">
        {property.image ? (
          <Image
            width={1200}
            height={800}
            src={property.image}
            alt={property.name}
            priority
            unoptimized
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-500">
            Property image unavailable
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-10">
          <span className="rounded-full bg-brand px-4 py-2 text-xs font-semibold">
            {property.assetClass}
          </span>

          <h1 className="heading-font mt-5 text-4xl text-white! sm:text-5xl">
            {property.name}
          </h1>

          <p className="mt-3 flex items-center gap-2 text-white/90">
            <MapPin size={18} />
            {property.city}, {property.country}
          </p>
        </div>
      </section>

      {/* Metrics */}
      <section className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div
              key={metric.label}
              className="rounded-xl border border-gray-200 p-5 sm:p-7"
            >
              <Icon size={22} className="text-brand" />

              <p className="mt-5 text-sm text-gray-500">
                {metric.label}
              </p>

              <h2 className="heading-font mt-2 text-2xl sm:text-3xl">
                {metric.value}
              </h2>
            </div>
          );
        })}
      </section>

      {/* Description and information */}
      <section className="mt-14 grid gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">
            Investment Overview
          </p>

          <h2 className="heading-font mt-4 text-[28px]">
            About this opportunity
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-600">
            {property.description}
          </p>

          <h3 className="heading-font mt-10 text-[28px]">
            Key Investment Highlights
          </h3>

          <ul className="mt-6 space-y-4">
            {highlights.map((highlight, index) => (
              <li
                key={`${index}-${highlight}`}
                className="flex items-start gap-3 text-gray-700"
              >
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        {/* Investment information */}
        <aside className="h-fit rounded-xl border border-gray-200 p-6">
          <h3 className="heading-font text-2xl">
            Property Information
          </h3>

          <div className="mt-6 space-y-5">
            {[
              ["Property Reference", property.id],
              ["Location", property.city],
              ["Country", property.country],
              ["Region", property.region],
              ["Asset Class", property.assetClass],
              ["Tenure", property.tenure],
              [
                "Availability",
                property.status || property.availability || "Available",
              ],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between gap-4 border-b border-gray-100 pb-4 text-sm"
              >
                <span className="text-gray-500">{label}</span>
                <span className="text-right font-semibold">
                  {value || "Not specified"}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-7 space-y-3">

            {/* Download Investment Memorandum */}
            <button
              type="button"
              onClick={handleDownloadMemorandum}
              disabled={isDownloading}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-brand px-5 py-4 text-center font-semibold text-brand transition hover:bg-brand hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Download size={18} />
              {isDownloading
                ? "Preparing Download..."
                : "Download Investment Memorandum"}
            </button>

            {downloadError && (
              <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                {downloadError}
              </p>
            )}

            <Link
              href={`/portal/properties/${encodeURIComponent(property.id)}/nda`}
              className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-5 py-4 text-center font-semibold text-gray-800 transition hover:border-brand hover:text-brand"
            >
              Request Confidential Access
            </Link>

            <Link
              href={`/portal/contact?property=${encodeURIComponent(property.id)}`}
              className="mt-7 flex items-center justify-center gap-2 rounded-lg bg-brand px-5 py-4 text-center font-semibold text-white transition hover:bg-brand-hover"
            >
              Speak to Knight Frank
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <p className="mt-4 text-center text-xs leading-5 text-gray-400">
            Contact the investment advisory team for further information.
          </p>
        </aside>
      </section>
    </div>
  );
}
