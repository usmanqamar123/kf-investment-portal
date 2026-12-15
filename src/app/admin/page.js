
"use client";

import Link from "next/link";

import {
  Building2,
  Plus,
  TrendingUp,
  Wallet,
  MapPin,
  Pencil,
  Trash2,
  Archive,
  RotateCcw,
} from "lucide-react";

import { formatMoney, formatSize } from "@/app/lib/properties";

import {
  useAllProperties,
  archiveProperty,
  restoreProperty,
  deleteProperty,
} from "@/app/lib/propertyStore";

export default function AdminDashboard() {
  const allProperties = useAllProperties();

  const activeProperties = allProperties.filter(
    (property) => property.status !== "Archived"
  );

  const archivedProperties = allProperties.filter(
    (property) => property.status === "Archived"
  );

  const totalProperties = activeProperties.length;

  const totalValue = activeProperties.reduce(
    (total, property) => total + Number(property.price || 0),
    0
  );

  const averageYield =
    activeProperties.reduce(
      (total, property) => total + Number(property.yield || 0),
      0
    ) / (totalProperties || 1);

  function handleArchive(property) {
    const confirmed = window.confirm(
      `Are you sure you want to archive "${property.name}" (${property.id})? It will be hidden from the Investor Portal but can be restored later.`
    );

    if (!confirmed) return;

    try {
      archiveProperty(property.id);
    } catch (error) {
      console.error(error);
      window.alert("Unable to archive this property. Please try again.");
    }
  }

  function handleRestore(property) {
    const confirmed = window.confirm(
      `Restore "${property.name}" (${property.id}) to the active investment inventory?`
    );

    if (!confirmed) return;

    try {
      restoreProperty(property.id);
    } catch (error) {
      console.error(error);
      window.alert("Unable to restore this property. Please try again.");
    }
  }

  function handleDelete(property) {
    const confirmed = window.confirm(
      `Permanently delete "${property.name}" (${property.id})? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      deleteProperty(property.id);
    } catch (error) {
      console.error(error);
      window.alert("Unable to delete this property. Please try again.");
    }
  }

  const stats = [
    {
      label: "Active Opportunities",
      value: totalProperties,
      icon: Building2,
    },
    {
      label: "Archived Opportunities",
      value: archivedProperties.length,
      icon: Archive,
    },
    {
      label: "Total Active Portfolio Value",
      value: formatMoney(totalValue),
      icon: Wallet,
    },
    {
      label: "Average Net Yield",
      value: `${averageYield.toFixed(2)}%`,
      icon: TrendingUp,
    },
  ];

  function renderPropertyRows(propertyList, isArchived = false) {
    return propertyList.map((property) => (
      <tr
        key={property.id}
        className="transition hover:bg-gray-50"
      >
        <td className="px-6 py-5">
          <p className="font-medium text-gray-900">
            {property.name}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            {property.id}
          </p>
        </td>

        <td className="px-6 py-5 text-sm text-gray-600">
          <div className="flex items-center gap-1.5">
            <MapPin size={14} />
            {property.city}, {property.country}
          </div>
        </td>

        <td className="px-6 py-5 text-sm text-gray-600">
          {property.assetClass}
        </td>

        <td className="px-6 py-5 text-sm text-gray-600">
          {formatSize(property.size)}
        </td>

        <td className="px-6 py-5 text-sm font-medium text-gray-900">
          {formatMoney(property.price)}
        </td>

        <td className="px-6 py-5">
          <span className="font-medium text-gray-900">
            {property.yield}%
          </span>
        </td>

        <td className="px-6 py-5">
  {property.confidential === true ? (
    <span className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
      Confidential
    </span>
  ) : (
    <span className="inline-flex rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
      Public
    </span>
  )}
</td>

        <td className="px-6 py-5">
          {isArchived ? (
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => handleRestore(property)}
                className="inline-flex items-center gap-2 text-sm font-medium text-green-700 transition hover:text-green-900"
              >
                <RotateCcw size={15} />
                Restore
              </button>

              <button
                type="button"
                onClick={() => handleDelete(property)}
                className="inline-flex items-center gap-2 text-sm font-medium text-red-600 transition hover:text-red-800"
              >
                <Trash2 size={15} />
                Delete
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link
                href={`/admin/properties/${encodeURIComponent(property.id)}/edit`}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#d0103a] transition hover:text-[#9b1632]"
              >
                <Pencil size={15} />
                Edit
              </Link>

              <button
                type="button"
                onClick={() => handleArchive(property)}
                className="inline-flex items-center gap-2 text-sm font-medium text-amber-700 transition hover:text-amber-900"
              >
                <Archive size={15} />
                Archive
              </button>
            </div>
          )}
        </td>
      </tr>
    ));
  }

  function renderTable(propertyList, isArchived = false) {
    return (
      <div className="overflow-x-auto">
<table className="w-full min-w-[1150px] text-left">
              <thead className="bg-gray-50">
            <tr className="text-xs uppercase tracking-wider text-gray-500">
              <th className="px-6 py-4 font-medium">Property</th>
              <th className="px-6 py-4 font-medium">Location</th>
              <th className="px-6 py-4 font-medium">Asset Class</th>
              <th className="px-6 py-4 font-medium">Size</th>
              <th className="px-6 py-4 font-medium">Asking Price</th>
              <th className="px-6 py-4 font-medium">Net Yield</th>
                            <th className="px-6 py-4 font-medium">Visibility</th>
              <th className="px-6 py-4 font-medium">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {renderPropertyRows(propertyList, isArchived)}
          </tbody>
        </table>

        {propertyList.length === 0 && (
          <div className="p-12 text-center text-sm text-gray-500">
            {isArchived
              ? "No archived properties."
              : "No active investment opportunities available."}
          </div>
        )}
      </div>
    );
  }

  return (
    <main className="px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1440px]">

        {/* Page Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#d0103a]">
              Knight Frank
            </p>

            <h1 className="text-3xl font-semibold text-gray-900">
              Administration
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage investment opportunities and property information.
            </p>
          </div>

          <Link
            href="/admin/properties/new"
            className="inline-flex items-center justify-center gap-2 bg-[#d0103a] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#9b1632]"
          >
            <Plus size={17} />
            Add New Property
          </Link>
        </div>

        {/* Statistics */}
        <div className="mb-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="border border-gray-200 bg-white p-6"
              >
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-sm text-gray-500">
                    {stat.label}
                  </p>

                  <Icon size={20} className="text-[#d0103a]" />
                </div>

                <p className="text-2xl font-semibold text-gray-900">
                  {stat.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Active Property Inventory */}
        <section className="mb-10 border border-gray-200 bg-white">
          <div className="flex flex-col justify-between gap-3 border-b border-gray-200 p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Active Investment Opportunities
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Properties currently available in the Investor Portal.
              </p>
            </div>

            <span className="text-sm text-gray-500">
              {activeProperties.length} active properties
            </span>
          </div>

          {renderTable(activeProperties)}
        </section>

        {/* Archived Property Inventory */}
        <section className="border border-gray-200 bg-white">
          <div className="flex flex-col justify-between gap-3 border-b border-gray-200 p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                <Archive size={19} className="text-gray-500" />
                Archived Properties
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Archived opportunities are hidden from investors. You can restore or permanently delete them here.
              </p>
            </div>

            <span className="text-sm text-gray-500">
              {archivedProperties.length} archived properties
            </span>
          </div>

          {renderTable(archivedProperties, true)}
        </section>

        <p className="mt-6 text-xs text-gray-400">
          Administration Portal 
        </p>
      </div>
    </main>
  );
}
