
"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X, ArrowUpDown } from "lucide-react";

import PropertyCard from "@/app/components/PropertyCard";
import { regions, assetClasses } from "@/app/lib/properties";
import { useProperties } from "@/app/lib/propertyStore";

export default function PropertiesPage() {
  const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("featured");
    const properties = useProperties();

      const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const regionFromUrl = searchParams.get("region");
  const assetClassFromUrl = searchParams.get("assetClass");
  const countryFromUrl = searchParams.get("country");
  const tenureFromUrl = searchParams.get("tenure") || "All";
const minimumYieldFromUrl = searchParams.get("minimumYield") || "";


const region = regions.includes(regionFromUrl)
  ? regionFromUrl
  : "All Regions";

const assetClass = assetClasses.includes(assetClassFromUrl)
  ? assetClassFromUrl
  : "All Assets";

const tenure = ["Freehold", "Leasehold"].includes(tenureFromUrl)
  ? tenureFromUrl
  : "All";

const minimumYield =
  minimumYieldFromUrl !== null &&
  minimumYieldFromUrl.trim() !== "" &&
  Number.isFinite(Number(minimumYieldFromUrl)) &&
  Number(minimumYieldFromUrl) >= 0
    ? minimumYieldFromUrl
    : "";

    const availableCountries = [
  ...new Set(
    properties
      .filter(
        (property) =>
          region === "All Regions" || property.region === region
      )
      .map((property) => property.country)
  ),
].sort();

const country = availableCountries.includes(countryFromUrl)
  ? countryFromUrl
  : "All Countries";


  // Update URL when a region or asset class changes
  function updateUrlFilter(key, value, defaultValue) {
    const params = new URLSearchParams(searchParams.toString());

    if (value === defaultValue) {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    const queryString = params.toString();

    router.replace(
      queryString ? `${pathname}?${queryString}` : pathname,
      { scroll: false }
    );
  }

  function handleRegionChange(value) {
  const params = new URLSearchParams(searchParams.toString());

  if (value === "All Regions") {
    params.delete("region");
  } else {
    params.set("region", value);
  }

  // Reset country when region changes
  params.delete("country");

  const queryString = params.toString();

  router.replace(
    queryString ? `${pathname}?${queryString}` : pathname,
    { scroll: false }
  );
}

 
const query = search.toLowerCase().trim();

const filtered = properties.filter((property) => {
  const matchesSearch =
    property.name.toLowerCase().includes(query) ||
    property.city.toLowerCase().includes(query) ||
    property.country.toLowerCase().includes(query);

  const matchesRegion =
    region === "All Regions" || property.region === region;

  const matchesCountry =
    country === "All Countries" || property.country === country;

  const matchesAssetClass =
    assetClass === "All Assets" ||
    property.assetClass === assetClass;

  const matchesTenure =
    tenure === "All" || property.tenure === tenure;

  const matchesYield =
    minimumYield === "" ||
    property.yield >= Number(minimumYield);

  return (
    matchesSearch &&
    matchesRegion &&
    matchesCountry &&
    matchesAssetClass &&
    matchesTenure &&
    matchesYield
  );
});

const filteredProperties = [...filtered];

switch (sortBy) {
  case "price-asc":
    filteredProperties.sort((a, b) => a.price - b.price);
    break;

  case "price-desc":
    filteredProperties.sort((a, b) => b.price - a.price);
    break;

  case "yield-desc":
    filteredProperties.sort((a, b) => b.yield - a.yield);
    break;

  case "yield-asc":
    filteredProperties.sort((a, b) => a.yield - b.yield);
    break;

  case "size-desc":
    filteredProperties.sort((a, b) => b.size - a.size);
    break;

  case "size-asc":
    filteredProperties.sort((a, b) => a.size - b.size);
    break;

  default:
    break;
}
 

function clearFilters() {
  setSearch("");
  setSortBy("featured");

  router.replace(pathname, { scroll: false });
}


   // Remove individual filters
 function removeFilter(type) {
  switch (type) {
    case "search":
      setSearch("");
      break;

    case "region":
      updateUrlFilter("region", "All Regions", "All Regions");
      break;

      case "country":
  updateUrlFilter("country", "All Countries", "All Countries");
  break;

    case "assetClass":
      updateUrlFilter("assetClass", "All Assets", "All Assets");
      break;

    case "tenure":
      updateUrlFilter("tenure", "All", "All");
      break;

    case "minimumYield":
      updateUrlFilter("minimumYield", "", "");
      break;

    default:
      break;
  }
}

    // Active filters
  const activeFilters = [
    ...(search
      ? [{ type: "search", label: `Search: ${search}` }]
      : []),
    ...(region !== "All Regions"
      ? [{ type: "region", label: region }]
      : []),
      ...(country !== "All Countries"
  ? [{ type: "country", label: country }]
  : []),
    ...(assetClass !== "All Assets"
      ? [{ type: "assetClass", label: assetClass }]
      : []),
    ...(tenure !== "All"
      ? [{ type: "tenure", label: tenure }]
      : []),
    ...(minimumYield !== ""
      ? [{
          type: "minimumYield",
          label: `Minimum yield: ${minimumYield}%`,
        }]
      : []),
  ];


  return (
    <div>

      {/* Heading */}
      <section className="mb-10 border-b border-gray-200 pb-8">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-brand">
          Investment Marketplace
        </p>

        <h1 className="heading-font text-4xl sm:text-5xl">
          Investment opportunities
        </h1>

        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-600">
          Discover commercial real estate investments across
          international markets.
        </p>
      </section>

      {/* Search and filters */}
      <section className="mb-10 rounded-xl border border-gray-200 bg-white p-5 sm:p-7">

        <div className="mb-6 flex items-center gap-3">
          <SlidersHorizontal size={20} className="text-brand" />
          <h2 className="text-lg font-semibold">Search and filter</h2>
        </div>

<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          <div className="relative sm:col-span-2 lg:col-span-2">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search properties, city or country..."
              className="w-full rounded-lg border border-gray-300 py-3.5 pl-11 pr-4 outline-none focus:border-brand"
            />
          </div>

         <select
  value={region}
  onChange={(e) => handleRegionChange(e.target.value)}
  className="rounded-lg border border-gray-300 px-4 py-3.5 outline-none focus:border-brand"
>
  <option>All Regions</option>
  {regions.map((item) => (
    <option key={item}>{item}</option>
  ))}
</select>

<select
  value={country}
  onChange={(e) =>
    updateUrlFilter("country", e.target.value, "All Countries")
  }
  className="rounded-lg border border-gray-300 px-4 py-3.5 outline-none focus:border-brand"
>
  <option value="All Countries">All Countries</option>

  {availableCountries.map((item) => (
    <option key={item} value={item}>
      {item}
    </option>
  ))}
</select>

          <select
            value={assetClass}
onChange={(e) => {
  updateUrlFilter("assetClass", e.target.value, "All Assets");
}}
            className="rounded-lg border border-gray-300 px-4 py-3.5 outline-none focus:border-brand"
          >
            {assetClasses.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <select
            value={tenure}
onChange={(e) =>
    updateUrlFilter("tenure", e.target.value, "All")
  }
              className="rounded-lg border border-gray-300 px-4 py-3.5 outline-none focus:border-brand"
          >
            <option value="All">All Tenures</option>
            <option value="Freehold">Freehold</option>
            <option value="Leasehold">Leasehold</option>
          </select>

        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">

          <div className="flex items-center gap-3">
            <label className="text-sm text-gray-600">
              Minimum yield:
            </label>

            <input
              type="number"
              min="0"
              max="100"
              step="0.1"
              value={minimumYield}
 onChange={(e) =>
    updateUrlFilter("minimumYield", e.target.value, "")
  }
                placeholder="e.g. 6.5"
              className="w-28 rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-brand"
            />

            <span className="text-sm text-gray-500">%</span>
          </div>

          <button
            onClick={clearFilters}
            className="flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover"
          >
            <X size={16} />
            Clear filters
          </button>

        </div>

{/* Active filter indicators */}
        {activeFilters.length > 0 && (
          <div className="mt-6 border-t border-gray-100 pt-5">

            <div className="flex flex-wrap items-center gap-3">

              <span className="text-sm font-semibold text-gray-700">
                Active filters:
              </span>

              {activeFilters.map((filter) => (
                <button
                  key={filter.type}
                  onClick={() => removeFilter(filter.type)}
                  className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-medium text-gray-700 transition hover:border-brand hover:text-brand"
                >
                  {filter.label}
                  <X size={13} />
                </button>
              ))}

            </div>

          </div>
        )}
      </section>

      {/* Results */}
      <section>

        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="heading-font text-[28px]">
              Available opportunities
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Showing {filteredProperties.length} of {properties.length} properties
            </p>
          </div>

           {/* Sorting */}
          <div className="flex items-center gap-3">

            <ArrowUpDown
              size={18}
              className="shrink-0 text-gray-500"
            />

            <label
              htmlFor="sort-properties"
              className="shrink-0 text-sm text-gray-600"
            >
              Sort by:
            </label>

            <select
              id="sort-properties"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="min-w-0 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-brand"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="yield-desc">Yield: Highest First</option>
              <option value="yield-asc">Yield: Lowest First</option>
              <option value="size-desc">Size: Largest First</option>
              <option value="size-asc">Size: Smallest First</option>
            </select>

          </div>

          <span className="rounded-full bg-brand/5 px-4 py-2 text-sm font-medium text-brand">
            Investment Listings
          </span>
        </div>

        {filteredProperties.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-gray-300 py-20 text-center">
            <Search size={36} className="mx-auto text-gray-300" />

            <h3 className="heading-font mt-5 text-2xl">
              No investments found
            </h3>

            <p className="mt-3 text-gray-500">
              Try changing your search criteria or filters.
            </p>

            <button
              onClick={clearFilters}
              className="mt-6 rounded-lg bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-hover"
            >
              Reset Search
            </button>
          </div>
        )}

      </section>

    </div>
  );
}
