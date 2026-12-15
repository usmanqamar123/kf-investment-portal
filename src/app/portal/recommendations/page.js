
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  SlidersHorizontal,
  TrendingUp,
  MapPin,
  Building2,
  Wallet,
  RotateCcw,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import {
  properties,
  regions,
  assetClasses,
  formatMoney,
  formatSize,
} from "@/app/lib/properties";

import {
  DEFAULT_INVESTMENT_PREFERENCES,
  getInvestmentPreferences,
  saveInvestmentPreferences,
} from "@/app/lib/investmentPreferences";
import Image from "next/image";

export default function RecommendationsPage() {
  const [criteria, setCriteria] = useState(
    () => getInvestmentPreferences()
  );

  const recommendations = useMemo(() => {
    return properties
      .map((property) => {
        const matches = {
          region:
            criteria.region === "All Regions" ||
            property.region === criteria.region,

          assetClass:
            criteria.assetClass === "All Assets" ||
            property.assetClass === criteria.assetClass,

          minYield:
            property.yield >= Number(criteria.minYield || 0),

          maxBudget:
            Number(criteria.maxBudget) === 0 ||
            property.price <= Number(criteria.maxBudget),

          tenure:
            criteria.tenure === "Any" ||
            property.tenure === criteria.tenure,
        };

        const matchedCriteria = Object.values(matches).filter(
          Boolean
        ).length;

        const matchScore = Math.round(
          (matchedCriteria / Object.keys(matches).length) * 100
        );

        return {
          ...property,
          matches,
          matchScore,
        };
      })
      .filter((property) => property.matchScore === 100)
      .sort((a, b) => b.yield - a.yield);
  }, [criteria]);

  function updateCriteria(name, value) {
    setCriteria((previous) => {
      const updated = {
        ...previous,
        [name]: value,
      };

      saveInvestmentPreferences(updated);

      return updated;
    });
  }

  function resetCriteria() {
    setCriteria(DEFAULT_INVESTMENT_PREFERENCES);
    saveInvestmentPreferences(DEFAULT_INVESTMENT_PREFERENCES);
  }

  const activeFilters = [
    criteria.region !== "All Regions",
    criteria.assetClass !== "All Assets",
    criteria.minYield !== "0" && criteria.minYield !== "6",
    criteria.maxBudget !== "0",
    criteria.tenure !== "Any",
  ].filter(Boolean).length;

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Page heading */}
      <section>
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-brand">
          <Sparkles size={17} />
          Personalised Investment Discovery
        </div>

        <h1 className="heading-font text-3xl leading-tight text-gray-900 sm:text-4xl">
          Recommended Investments
        </h1>

        <p className="mt-3 max-w-2xl text-base leading-7 text-gray-600">
          Discover investment opportunities aligned with your preferred
          markets, asset classes, investment budget and target returns.
        </p>
      </section>

      {/* Investment criteria */}
      <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-gray-100 p-3">
              <SlidersHorizontal size={20} className="text-brand" />
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">
                Your Investment Criteria
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Adjust your preferences to find suitable opportunities.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={resetCriteria}
            className="flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-brand"
          >
            <RotateCcw size={15} />
            Reset criteria
          </button>

        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {/* Region */}
          <div>
            <label
              htmlFor="region"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Preferred Region
            </label>

            <select
              id="region"
              value={criteria.region}
              onChange={(e) => updateCriteria("region", e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10"
            >
              <option value="All Regions">All Regions</option>

              {regions
                .filter((region) => region !== "All Regions")
                .map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
            </select>
          </div>

          {/* Asset class */}
          <div>
            <label
              htmlFor="assetClass"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Asset Class
            </label>

            <select
              id="assetClass"
              value={criteria.assetClass}
              onChange={(e) =>
                updateCriteria("assetClass", e.target.value)
              }
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10"
            >
              {assetClasses.map((asset) => (
                <option key={asset} value={asset}>
                  {asset}
                </option>
              ))}
            </select>
          </div>

          {/* Minimum yield */}
          <div>
            <label
              htmlFor="minYield"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Minimum Target Yield
            </label>

            <select
              id="minYield"
              value={criteria.minYield}
              onChange={(e) => updateCriteria("minYield", e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10"
            >
              <option value="0">Any Yield</option>
              <option value="5">5% or higher</option>
              <option value="6">6% or higher</option>
              <option value="6.5">6.5% or higher</option>
              <option value="7">7% or higher</option>
            </select>
          </div>

          {/* Maximum budget */}
          <div>
            <label
              htmlFor="maxBudget"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Maximum Investment Budget
            </label>

            <select
              id="maxBudget"
              value={criteria.maxBudget}
              onChange={(e) =>
                updateCriteria("maxBudget", e.target.value)
              }
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10"
            >
              <option value="0">No Budget Limit</option>
              <option value="100000000">Up to $100M</option>
              <option value="150000000">Up to $150M</option>
              <option value="175000000">Up to $175M</option>
              <option value="200000000">Up to $200M</option>
              <option value="250000000">Up to $250M</option>
            </select>
          </div>

          {/* Tenure */}
          <div>
            <label
              htmlFor="tenure"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Ownership Preference
            </label>

            <select
              id="tenure"
              value={criteria.tenure}
              onChange={(e) => updateCriteria("tenure", e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10"
            >
              <option value="Any">Any Tenure</option>
              <option value="Freehold">Freehold</option>
              <option value="Leasehold">Leasehold</option>
            </select>
          </div>

        </div>

        <div className="mt-6 flex items-center gap-2 border-t border-gray-100 pt-5 text-sm text-gray-500">
          <CheckCircle2 size={16} className="text-green-600" />
          Your investment preferences are saved automatically.
        </div>

      </section>

      {/* Recommendation results */}
      <section>

        <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand">
              Matching Opportunities
            </p>

            <h2 className="heading-font text-[28px]">
              Investment Matches
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Properties matching all your selected investment criteria.
            </p>
          </div>

          <div className="text-sm text-gray-600">
            <span className="font-semibold text-gray-900">
              {recommendations.length}
            </span>{" "}
            {recommendations.length === 1 ? "property" : "properties"} found
            {activeFilters > 0 && ` · ${activeFilters} active preferences`}
          </div>

        </div>

        {recommendations.length > 0 ? (

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

            {recommendations.map((property) => (

              <article
                key={property.id}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >

                {/* Property image */}
                <div className="relative h-52 overflow-hidden bg-gray-100">

                  <Image
                    src={property.image}
                    alt={property.name}
                    width={500}
                    height={500}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs font-semibold text-green-700 shadow-sm">
                    <Sparkles size={13} />
                    {property.matchScore}% Match
                  </div>

                </div>

                {/* Property information */}
                <div className="space-y-4 p-5">

                  <div>

                    <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                      {property.assetClass}
                    </p>

                    <h3 className="mt-2 text-lg font-semibold text-gray-900">
                      {property.name}
                    </h3>

                    <p className="mt-2 flex items-center gap-1.5 text-sm text-gray-500">
                      <MapPin size={15} />
                      {property.city}, {property.country}
                    </p>

                  </div>

                  {/* Investment metrics */}
                  <div className="grid grid-cols-2 gap-4 border-y border-gray-100 py-4">

                    <div>
                      <p className="text-xs text-gray-500">
                        Target Yield
                      </p>

                      <p className="mt-1 flex items-center gap-1.5 font-semibold text-gray-900">
                        <TrendingUp size={15} className="text-green-600" />
                        {property.yield}%
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">
                        Asking Price
                      </p>

                      <p className="mt-1 flex items-center gap-1.5 font-semibold text-gray-900">
                        <Wallet size={15} />
                        {formatMoney(property.price)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">
                        Property Size
                      </p>

                      <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-gray-800">
                        <Building2 size={15} />
                        {formatSize(property.size)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">
                        Ownership
                      </p>

                      <p className="mt-1 text-sm font-medium text-gray-800">
                        {property.tenure}
                      </p>
                    </div>

                  </div>

                  {/* Match explanation */}
                  <div className="rounded-lg bg-gray-50 p-4">

                    <p className="text-xs font-semibold text-gray-700">
                      Why we recommend this
                    </p>

                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      This property matches your selected region,
                      asset class, minimum yield, investment budget
                      and ownership preferences.
                    </p>

                  </div>

                  {/* Property action */}
                  <Link
                    href={`/portal/properties/${property.id}`}
                    className="flex items-center justify-center gap-2 rounded-lg bg-brand px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover"
                  >
                    View Investment
                    <ArrowUpRight size={17} />
                  </Link>

                </div>

              </article>

            ))}

          </div>

        ) : (

          /* No matches */
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">

            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
              <SlidersHorizontal size={24} className="text-gray-500" />
            </div>

            <h3 className="text-lg font-semibold text-gray-900">
              No exact matches found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
              No current opportunities meet all your selected criteria.
              Try adjusting your preferences to discover more investments.
            </p>

            <button
              type="button"
              onClick={resetCriteria}
              className="mt-6 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover"
            >
              Reset Investment Criteria
            </button>

          </div>

        )}

      </section>

      {/* Advisory section */}
      <section className="rounded-2xl bg-gray-950 px-7 py-10 text-white sm:px-10">

        <p className="text-sm font-semibold uppercase tracking-widest text-white/60">
          Investment Advisory
        </p>

        <h2 className="heading-font mt-4 max-w-2xl text-3xl leading-tight sm:text-4xl text-white!">
          Looking for something more specific?
        </h2>

        <p className="mt-4 max-w-xl leading-relaxed text-white/70">
          Speak with our investment advisory team to explore opportunities
          that align with your individual investment objectives.
        </p>

        <Link
          href="/portal/contact"
          className="mt-7 inline-flex items-center gap-3 rounded-lg bg-brand px-6 py-4 font-semibold text-white transition hover:bg-brand-hover"
        >
          Contact Advisory Team
          <ArrowUpRight size={18} />
        </Link>

      </section>

    </div>
  );
}
