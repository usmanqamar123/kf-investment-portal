"use client";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Globe2,
  TrendingUp,
  Wallet,
  Sparkles,
} from "lucide-react";

import PropertyCard from "@/app/components/PropertyCard";
import { regionImages, regions, assetClasses } from "@/app/lib/properties";
import { useProperties } from "@/app/lib/propertyStore";
import Image from "next/image";
import RecentlyViewedProperties from "@/app/components/RecentlyViewedProperties";
import RecommendedForYou from "@/app/components/RecommendedForYou";


export default function DashboardPage() {
  const properties = useProperties();
  const featured = properties.slice(0, 3);


  const stats = [
  {
    title: "Available Opportunities",
    value: String(properties.length).padStart(2, "0"),
    icon: Building2,
  },
  {
    title: "Global Regions",
    value: String(
      new Set(properties.map((property) => property.region).filter(Boolean)).size
    ).padStart(2, "0"),
    icon: Globe2,
  },
  {
    title: "Asset Classes",
    value: String(
      new Set(properties.map((property) => property.assetClass).filter(Boolean)).size
    ).padStart(2, "0"),
    icon: Wallet,
  },
  {
    title: "Investment Focus",
    value: "Global",
    icon: TrendingUp,
  },
];


  
  const recommended = properties
    .filter((property) => property.yield >= 6)
    .sort((a, b) => b.yield - a.yield)
    .slice(0, 3);

  return (
    <div className="space-y-16">

      {/* Welcome section */}
      <section className="flex flex-col justify-between gap-8 border-b border-gray-200 pb-10 lg:flex-row lg:items-end">

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            Investor Dashboard
          </p>

          <h1 className="heading-font text-4xl leading-tight sm:text-5xl">
            Discover global
            <br />
            investment opportunities.
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-600">
            Explore carefully presented commercial real estate
            opportunities across international markets.
          </p>
        </div>

        <Link
          href="/portal/properties"
          className="inline-flex shrink-0 items-center justify-center gap-3 rounded-lg bg-brand px-6 py-4 font-semibold text-white hover:bg-brand-hover"
        >
          Explore Investments
          <ArrowRight size={19} />
        </Link>

      </section>



      {/* Overview statistics */}
      <section>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-xl border border-gray-200 p-6"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">{stat.title}</p>
                  <Icon size={20} className="text-brand" />
                </div>

                <h2 className="heading-font mt-5 text-3xl">
                  {stat.value}
                </h2>
              </div>
            );
          })}

        </div>
      </section>


{/* Recommended investments */}
<section>
  <RecommendedForYou />
</section>


      {/* Region selection */}
      <section>
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand">
              Explore by geography
            </p>
            <h2 className="heading-font text-[28px]">
              Global investment markets
            </h2>
            <p className="mt-2 text-gray-500">
              Select a region to discover available opportunities.
            </p>
          </div>

          <Globe2 className="hidden text-brand sm:block" size={30} />
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">

     {regions.map((region) => (
  <Link
    key={region}
    href={`/portal/properties?region=${encodeURIComponent(region)}`}
    className="group relative h-36 overflow-hidden rounded-xl bg-gray-900 sm:h-44"
  >
    <Image
      src={regionImages[region]}
      alt={`${region} investment opportunities`}
      fill
      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
      className="object-cover opacity-80 transition duration-500 group-hover:scale-110 group-hover:opacity-100"
    />

    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

    <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between p-4 text-white">
      <span className="font-semibold">{region}</span>
      <ArrowUpRight size={19} />
    </div>
  </Link>
))}

        </div>
      </section>

      {/* Asset classes */}
      <section>
        <div className="mb-7">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand">
            Explore by sector
          </p>

          <h2 className="heading-font text-[28px]">
            Investment asset classes
          </h2>
        </div>

        <div className="flex flex-wrap gap-3">
          {assetClasses.map((asset) => (
            <Link
              key={asset}
              href={`/portal/properties?assetClass=${encodeURIComponent(asset)}`}
              className="rounded-full border border-gray-300 px-5 py-3 text-sm font-medium hover:border-brand hover:bg-brand hover:text-white"
            >
              {asset}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured properties */}
      <section>
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand">
              Featured Opportunities
            </p>

            <h2 className="heading-font text-[28px]">
              Selected investments
            </h2>
          </div>

          <Link
            href="/portal/properties"
            className="flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover"
          >
            View All Opportunities
            <ArrowRight size={18} />
          </Link>

        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>
           
           
            <section>
      {/* Recently viewed properties */}
      <RecentlyViewedProperties />

                  </section>

      {/* Call to action */}

      {/* Call to action */}
      <section className="rounded-2xl bg-gray-950 px-7 py-12 text-white sm:px-12 sm:py-16">

        <p className="text-sm font-semibold uppercase tracking-widest text-white/60">
          Investment Advisory
        </p>

        <h2 className="heading-font mt-5 max-w-2xl text-4xl leading-tight !text-white sm:text-5xl">
          Looking for a specific investment opportunity?
        </h2>

        <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
          Connect with our investment advisory team to explore
          opportunities aligned with your investment objectives.
        </p>

        <Link
          href="/portal/contact"
          className="mt-8 inline-flex items-center gap-3 rounded-lg bg-brand px-6 py-4 font-semibold text-white hover:bg-brand-hover"
        >
          Contact Advisory Team
          <ArrowUpRight size={19} />
        </Link>

      </section>

    </div>
  );
}
