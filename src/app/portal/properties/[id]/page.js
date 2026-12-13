
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  Ruler,
  Wallet,
  TrendingUp,
  Building2,
  Heart,
} from "lucide-react";
import Image from "next/image";

import {
  properties,
  formatMoney,
  formatSize,
} from "@/app/lib/properties";

import RecentlyViewedTracker from "@/app/components/RecentlyViewedTracker";

export default async function PropertyDetailsPage({ params }) {
  const { id } = await params;

  const property = properties.find((item) => item.id === id);

  if (!property) notFound();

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
      label: "Property Size",
      value: formatSize(property.size),
      icon: Ruler,
    },
  ];

  return (
    <div>

      <RecentlyViewedTracker propertyId={property.id} />

      <Link
        href="/properties"
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover"
      >
        <ArrowLeft size={18} />
        Back to Investments
      </Link>

      {/* Property image */}
      <section className="relative h-[320px] overflow-hidden rounded-2xl bg-gray-100 sm:h-[480px]">

        <Image
          width={1200}
          height={800}
          src={property.image}
          alt={property.name}
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-10">

          <span className="rounded-full bg-brand px-4 py-2 text-xs font-semibold">
            {property.assetClass}
          </span>

          <h1 className="heading-font mt-5 text-4xl text-white sm:text-5xl">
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
            {property.highlights.map((highlight) => (
              <li
                key={highlight}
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
              ["Availability", property.status],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between gap-4 border-b border-gray-100 pb-4 text-sm"
              >
                <span className="text-gray-500">{label}</span>
                <span className="text-right font-semibold">{value}</span>
              </div>
            ))}

          </div>

         <Link
  href={`/portal/contact?property=${property.id}`}
  className="mt-7 flex items-center justify-center gap-2 rounded-lg bg-brand px-5 py-4 text-center font-semibold text-white hover:bg-brand-hover"
>
  Request Information
  <ArrowUpRight size={18} />
</Link>

          <p className="mt-4 text-center text-xs leading-5 text-gray-400">
            Contact the investment advisory team for further information.
          </p>

        </aside>

      </section>

    </div>
  );
}
