
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  Save,
  X,
} from "lucide-react";

import {
  regions,
  assetClasses,
} from "@/app/lib/properties";

import { saveProperty } from "@/app/lib/propertyStore";

import {
  saveMemorandum,
  deleteMemorandum,
} from "@/app/lib/memorandumStore";
import Image from "next/image";

const initialForm = {
  name: "",
  city: "",
  country: "",
  region: "Europe",
  assetClass: "Offices",
  size: "",
  income: "",
  price: "",
  yield: "",
  tenure: "Freehold",
  description: "",
  highlights: "",
};

const inputClass =
  "w-full border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-[#d0103a]";

const labelClass =
  "mb-2 block text-sm font-medium text-gray-700";

export default function AddPropertyPage() {
  const router = useRouter();

  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [images, setImages] = useState([]);
  const [memorandum, setMemorandum] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleImagesChange(event) {
    const selectedFiles = Array.from(event.target.files || []);

    if (images.length + selectedFiles.length > 3) {
      setError("You can upload a maximum of 3 photographs.");
      event.target.value = "";
      return;
    }

    const validFiles = selectedFiles.filter(
      (file) => file.type.startsWith("image/")
    );

    if (validFiles.length !== selectedFiles.length) {
      setError("Please select image files only.");
      event.target.value = "";
      return;
    }

    if (validFiles.some((file) => file.size > 400 * 1024)) {
      setError("Each photograph must be smaller than 400 KB.");
      event.target.value = "";
      return;
    }

    setError("");

    validFiles.forEach((file) => {
      const reader = new FileReader();

      reader.onload = () => {
        setImages((previous) => [
          ...previous,
          {
            name: file.name,
            data: reader.result,
          },
        ]);
      };

      reader.onerror = () => {
        setError(`Unable to read ${file.name}.`);
      };

      reader.readAsDataURL(file);
    });

    event.target.value = "";
  }

  function removeImage(index) {
    setImages((previous) =>
      previous.filter((_, i) => i !== index)
    );
  }

  function handleMemorandumChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Please select a PDF document.");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("The Investment Memorandum must be smaller than 2 MB.");
      event.target.value = "";
      return;
    }

    setError("");
    setMemorandum(file);

    event.target.value = "";
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSaving) return;

    setError("");
    setIsSaving(true);

    const propertyId = `KF-${Date.now()}`;
    let memorandumSaved = false;

    try {
      let memorandumReference = null;

      // Save the actual PDF in IndexedDB.
      if (memorandum) {
        memorandumReference = await saveMemorandum(
          propertyId,
          memorandum
        );

        memorandumSaved = true;
      }

      const newProperty = {
        ...form,
        id: propertyId,
        size: Number(form.size),
        income: Number(form.income),
        price: Number(form.price),
        yield: Number(form.yield),

        highlights: form.highlights
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),

        images: images,
        image: images[0]?.data || "",

        investmentMemorandum: memorandumReference,

        availability: "Available",
        confidential: false,
        status: "Active",
      };

      try {
        saveProperty(newProperty);
      } catch (saveError) {
        // Remove the PDF if property saving fails.
        if (memorandumSaved) {
          await deleteMemorandum(propertyId);
          memorandumSaved = false;
        }

        throw saveError;
      }

      router.push("/admin");
    } catch (err) {
      console.error("Unable to save property:", err);

      setError(
        "Unable to save the property or its Investment Memorandum. Please try again."
      );

      setIsSaving(false);
    }
  }

  return (
    <main className="px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1100px]">

        {/* Page Heading */}
        <div className="mb-8">
          <Link
            href="/admin"
            className="mb-6 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#d0103a]"
          >
            <ArrowLeft size={16} />
            Back to Administration
          </Link>

          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center bg-[#fcecef]">
              <Building2 className="text-[#d0103a]" size={24} />
            </div>

            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Add New Property
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Enter the details of a new investment opportunity.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-7">

          {/* Property Information */}
          <section className="border border-gray-200 bg-white p-6 sm:p-8">
            <h2 className="mb-6 text-lg font-semibold text-gray-900">
              Property Information
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">

              <div className="sm:col-span-2">
                <label className={labelClass}>
                  Property Name *
                </label>

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Premium Office Tower"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>City *</label>

                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="e.g. London"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Country *</label>

                <input
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  placeholder="e.g. United Kingdom"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Region *</label>

                <select
                  name="region"
                  value={form.region}
                  onChange={handleChange}
                  className={inputClass}
                  required
                >
                  {regions.map((region) => (
                    <option key={region} value={region}>
                      {region}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Asset Class *</label>

                <select
                  name="assetClass"
                  value={form.assetClass}
                  onChange={handleChange}
                  className={inputClass}
                  required
                >
                  {assetClasses
                    .filter((item) => item !== "All Assets")
                    .map((asset) => (
                      <option key={asset} value={asset}>
                        {asset}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Tenure *</label>

                <select
                  name="tenure"
                  value={form.tenure}
                  onChange={handleChange}
                  className={inputClass}
                  required
                >
                  <option value="Freehold">Freehold</option>
                  <option value="Leasehold">Leasehold</option>
                </select>
              </div>

            </div>
          </section>

          {/* Investment Metrics */}
          <section className="border border-gray-200 bg-white p-6 sm:p-8">
            <h2 className="mb-2 text-lg font-semibold text-gray-900">
              Investment Metrics
            </h2>

            <p className="mb-6 text-sm text-gray-500">
              Enter the financial and physical property information.
            </p>

            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label className={labelClass}>
                  Property Size (sq ft) *
                </label>

                <input
                  type="number"
                  name="size"
                  min="1"
                  value={form.size}
                  onChange={handleChange}
                  placeholder="e.g. 250000"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  Asking Price (USD) *
                </label>

                <input
                  type="number"
                  name="price"
                  min="1"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="e.g. 125000000"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  Net Annual Income (USD) *
                </label>

                <input
                  type="number"
                  name="income"
                  min="0"
                  value={form.income}
                  onChange={handleChange}
                  placeholder="e.g. 8500000"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  Net Yield (%) *
                </label>

                <input
                  type="number"
                  name="yield"
                  min="0"
                  max="100"
                  step="0.01"
                  value={form.yield}
                  onChange={handleChange}
                  placeholder="e.g. 6.8"
                  className={inputClass}
                  required
                />
              </div>

            </div>
          </section>

          {/* Investment Overview */}
          <section className="border border-gray-200 bg-white p-6 sm:p-8">
            <h2 className="mb-6 text-lg font-semibold text-gray-900">
              Investment Overview
            </h2>

            <div className="mb-5">
              <label className={labelClass}>
                Investment Summary *
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={5}
                placeholder="Provide a concise overview of the investment opportunity..."
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className={labelClass}>
                Key Investment Highlights
              </label>

              <textarea
                name="highlights"
                value={form.highlights}
                onChange={handleChange}
                rows={5}
                placeholder={"Enter one highlight per line:\nPrime location\nStrong tenant covenant\nAttractive investment yield"}
                className={inputClass}
              />

              <p className="mt-2 text-xs text-gray-400">
                Enter each investment highlight on a separate line.
              </p>
            </div>
          </section>

          {/* Property Media */}
          <section className="border border-gray-200 bg-white p-6 sm:p-8">

            <h2 className="mb-2 text-lg font-semibold text-gray-900">
              Property Media
            </h2>

            <p className="mb-6 text-sm text-gray-500">
              Upload property photographs and the Investment Memorandum.
            </p>

            {/* Photographs */}
            <div className="mb-8">

              <label className={labelClass}>
                Property Photographs
              </label>

              <div className="border-2 border-dashed border-gray-300 p-8 text-center">

                <input
                  id="property-images"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImagesChange}
                  className="hidden"
                />

                <label
                  htmlFor="property-images"
                  className="cursor-pointer"
                >
                  <p className="text-sm font-medium text-[#d0103a]">
                    Click to upload photographs
                  </p>

                  <p className="mt-2 text-xs text-gray-400">
                    Maximum 3 images · 400 KB per image
                  </p>
                </label>

              </div>

              {/* Image Previews */}
              {images.length > 0 && (
                <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">

                  {images.map((image, index) => (
                    <div
                      key={`${image.name}-${index}`}
                      className="relative"
                    >

                      <Image
                        src={image.data}
                        alt={image.name}
                        width={500}
                        height={500}
                        className="h-40 w-full object-cover"
                      />

                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute right-2 top-2 bg-white px-2 py-1 text-xs text-red-600 shadow"
                      >
                        Remove
                      </button>

                      <p className="mt-2 truncate text-xs text-gray-500">
                        {image.name}
                      </p>

                      {index === 0 && (
                        <p className="mt-1 text-xs font-medium text-[#d0103a]">
                          Main Property Image
                        </p>
                      )}

                    </div>
                  ))}

                </div>
              )}

            </div>

            {/* Investment Memorandum */}
            <div>

              <label className={labelClass}>
                Investment Memorandum (IM)
              </label>

              <div className="border border-gray-200 p-5">

                <input
                  id="investment-memorandum"
                  type="file"
                  accept=".pdf,application/pdf"
                  onChange={handleMemorandumChange}
                  className="block w-full text-sm text-gray-600 file:mr-4 file:border-0 file:bg-gray-100 file:px-4 file:py-2 file:text-sm file:font-medium file:text-gray-700 hover:file:bg-gray-200"
                />

                {memorandum && (
                  <div className="mt-4 flex items-center justify-between gap-3 bg-gray-50 p-3">

                    <div>
                      <p className="text-sm font-medium text-gray-800">
                        {memorandum.name}
                      </p>

                      <p className="text-xs text-gray-400">
                        {(memorandum.size / 1024).toFixed(1)} KB
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setMemorandum(null)}
                      className="text-sm text-red-600 hover:underline"
                    >
                      Remove
                    </button>

                  </div>
                )}

                <p className="mt-3 text-xs text-gray-400">
                  PDF format · Maximum file size 2 MB
                </p>

              </div>

            </div>

          </section>

          {/* Error Message */}
          {error && (
            <p className="border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </p>
          )}

          {/* Actions */}
          <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">

            <Link
              href="/admin"
              className="inline-flex items-center justify-center gap-2 border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              <X size={16} />
              Cancel
            </Link>

            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center justify-center gap-2 bg-[#d0103a] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#9b1632] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={17} />
              {isSaving ? "Saving Property..." : "Save Property"}
            </button>

          </div>

        </form>
      </div>
    </main>
  );
}
