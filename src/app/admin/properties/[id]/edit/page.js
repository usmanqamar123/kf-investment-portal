
"use client";
import { useState, useSyncExternalStore, Suspense } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  ImagePlus,
  FileText,
  X,
} from "lucide-react";

import {
  regions,
  assetClasses,
} from "@/app/lib/properties";

import {
  useAllProperties,
  saveProperty,
} from "@/app/lib/propertyStore";
import Image from "next/image";

// Used to identify when the browser has hydrated.
const subscribeToHydration = () => () => {};
const getHydrationSnapshot = () => true;
const getServerHydrationSnapshot = () => false;

function EditPropertyContent() {
  const params = useParams();
  const router = useRouter();

const allProperties = useAllProperties();

  const isHydrated = useSyncExternalStore(
    subscribeToHydration,
    getHydrationSnapshot,
    getServerHydrationSnapshot
  );

  const id = decodeURIComponent(params.id);

  const property = allProperties.find(
    (item) => String(item.id) === String(id)
  );

  if (!property) {
    if (!isHydrated) {
      return (
        <main className="px-5 py-16 text-center text-gray-500">
          Loading property information...
        </main>
      );
    }

    return (
      <main className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-gray-700">Property not found.</p>

        <Link
          href="/admin"
          className="mt-4 inline-block text-[#d0103a]"
        >
          Return to Administration
        </Link>
      </main>
    );
  }

  return (
    <EditPropertyForm
      key={String(property.id)}
      property={property}
      router={router}
    />
  );
}

function EditPropertyForm({ property, router }) {
  const [form, setForm] = useState(() => ({
    ...property,
    name: property.name || "",
    city: property.city || "",
    country: property.country || "",
    region: property.region || "Europe",
    assetClass: property.assetClass || "Offices",
    size: property.size ?? "",
    income: property.income ?? "",
    price: property.price ?? "",
    yield: property.yield ?? "",
    tenure: property.tenure || "Freehold",
    description: property.description || "",
    highlights: Array.isArray(property.highlights)
      ? property.highlights.join("\n")
      : "",
  }));

  const [images, setImages] = useState(() =>
    Array.isArray(property.images)
      ? property.images
      : property.image
        ? [{ data: property.image, name: "Property image" }]
        : []
  );

  const [memorandum, setMemorandum] = useState(
    () => property.investmentMemorandum || null
  );

  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleImageUpload(event) {
    const files = Array.from(event.target.files || []);
    const remaining = 3 - images.length;

    if (files.length > remaining) {
      alert("You can upload a maximum of 3 images.");
      event.target.value = "";
      return;
    }

    files.forEach((file) => {
      if (!file.type.startsWith("image/")) {
        alert("Please select image files only.");
        return;
      }

      if (file.size > 400 * 1024) {
        alert(`${file.name} exceeds the 400KB limit.`);
        return;
      }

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

      reader.readAsDataURL(file);
    });

    event.target.value = "";
  }

  function removeImage(index) {
    setImages((previous) =>
      previous.filter((_, imageIndex) => imageIndex !== index)
    );
  }

  function handleMemorandumUpload(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Please upload a PDF file.");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("The PDF must be smaller than 2MB.");
      event.target.value = "";
      return;
    }

    setMemorandum({
      name: file.name,
      size: file.size,
    });

    event.target.value = "";
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (
      !form.name.trim() ||
      !form.city.trim() ||
      !form.country.trim()
    ) {
      setError(
        "Please complete the property name, city and country."
      );
      return;
    }

    const updatedProperty = {
      ...form,
      size: Number(form.size),
      income: Number(form.income),
      price: Number(form.price),
      yield: Number(form.yield),
      highlights: form.highlights
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
      images,
      image: images[0]?.data || "",
      investmentMemorandum: memorandum,
    };

    try {
      saveProperty(updatedProperty);
      router.push("/admin");
    } catch {
      setError(
        "Unable to save changes. Browser storage may be full."
      );
    }
  }

  const inputClass =
    "w-full border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none focus:border-[#d0103a]";

  const labelClass =
    "mb-2 block text-sm font-medium text-gray-700";

  return (
    <main className="px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-5xl">

        <Link
          href="/admin"
          className="mb-7 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#d0103a]"
        >
          <ArrowLeft size={16} />
          Back to Administration
        </Link>

        <div className="mb-9">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#d0103a]">
            Property Management
          </p>

          <h1 className="text-3xl font-semibold text-gray-900">
            Edit Property
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Update investment opportunity information · {form.id}
          </p>
        </div>

        {error && (
          <div className="mb-6 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">

          {/* Property Information */}
          <section className="border border-gray-200 bg-white p-6 sm:p-8">
            <h2 className="mb-6 text-lg font-semibold text-gray-900">
              Property Information
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelClass}>Property Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>City</label>
                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Country</label>
                <input
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Region</label>
                <select
                  name="region"
                  value={form.region}
                  onChange={handleChange}
                  className={inputClass}
                >
                  {regions.map((region) => (
                    <option key={region} value={region}>
                      {region}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Asset Class</label>
                <select
                  name="assetClass"
                  value={form.assetClass}
                  onChange={handleChange}
                  className={inputClass}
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
                <label className={labelClass}>Tenure</label>
                <select
                  name="tenure"
                  value={form.tenure}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option>Freehold</option>
                  <option>Leasehold</option>
                </select>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

  {/* Other property fields */}

  {/* Tenure */}
  <div>
    {/* Your existing Tenure field code */}
  </div>

  {/* ADD INVESTOR VISIBILITY HERE */}
  <div className="sm:col-span-2 border-t border-gray-200 pt-6">
    <h3 className="mb-3 text-sm font-semibold text-gray-900">
      Investor Visibility
    </h3>

    <label className="flex cursor-pointer items-start gap-3">
      <input
        type="checkbox"
        name="confidential"
        checked={Boolean(form.confidential)}
        onChange={(event) =>
          setForm((previous) => ({
            ...previous,
            confidential: event.target.checked,
          }))
        }
        className="mt-1 h-4 w-4 accent-[#d0103a]"
      />

      <span>
        <span className="block text-sm font-medium text-gray-800">
          Mark as Confidential
        </span>

        <span className="mt-1 block text-sm text-gray-500">
          Confidential properties are visible to administrators only and hidden from investors.
        </span>
      </span>
    </label>
  </div>

</div>
            </div>
          </section>

          {/* Investment Metrics */}
          <section className="border border-gray-200 bg-white p-6 sm:p-8">
            <h2 className="mb-6 text-lg font-semibold text-gray-900">
              Investment Metrics
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              {[
                ["size", "Property Size (sq ft)"],
                ["price", "Asking Price (USD)"],
                ["income", "Net Annual Income (USD)"],
                ["yield", "Net Yield (%)"],
              ].map(([name, label]) => (
                <div key={name}>
                  <label className={labelClass}>{label}</label>
                  <input
                    type="number"
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    className={inputClass}
                    min="0"
                    step="any"
                    required
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Description */}
          <section className="border border-gray-200 bg-white p-6 sm:p-8">
            <h2 className="mb-6 text-lg font-semibold text-gray-900">
              Investment Summary
            </h2>

            <label className={labelClass}>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={5}
              className={inputClass}
            />

            <label className={`${labelClass} mt-6`}>
              Key Investment Highlights
            </label>
            <textarea
              name="highlights"
              value={form.highlights}
              onChange={handleChange}
              rows={5}
              placeholder="Enter one highlight per line"
              className={inputClass}
            />
          </section>

          {/* Images */}
          <section className="border border-gray-200 bg-white p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-2">
              <ImagePlus size={20} className="text-[#d0103a]" />
              <h2 className="text-lg font-semibold text-gray-900">
                Property Photographs
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {images.map((image, index) => (
                <div key={index} className="relative">
                  <Image
                    src={image.data}
                    alt={image.name || `Property image ${index + 1}`}
                    width={500}
                    height={500}
                    className="h-36 w-full object-cover"
                  />

                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute right-2 top-2 bg-white p-1.5 text-red-600 shadow"
                    aria-label="Remove image"
                  >
                    <X size={15} />
                  </button>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs text-gray-500">
              Maximum 3 images, 400KB per image.
            </p>

            {images.length < 3 && (
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="mt-4 block text-sm"
              />
            )}
          </section>

          {/* Investment Memorandum */}
          <section className="border border-gray-200 bg-white p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-2">
              <FileText size={20} className="text-[#d0103a]" />
              <h2 className="text-lg font-semibold text-gray-900">
                Investment Memorandum
              </h2>
            </div>

            {memorandum && (
              <div className="mb-4 flex items-center justify-between border border-gray-200 p-4">
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    {memorandum.name}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    {memorandum.size
                      ? `${(memorandum.size / 1024).toFixed(0)} KB`
                      : "Previously uploaded"}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setMemorandum(null)}
                  className="text-red-600"
                  aria-label="Remove memorandum"
                >
                  <X size={18} />
                </button>
              </div>
            )}

            <input
              type="file"
              accept="application/pdf"
              onChange={handleMemorandumUpload}
              className="block text-sm"
            />

            <p className="mt-3 text-xs text-gray-500">
              PDF only, maximum 2MB.
            </p>
          </section>

          {/* Actions */}
          <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
            <Link
              href="/admin"
              className="border border-gray-300 px-6 py-3 text-center text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-[#d0103a] px-6 py-3 text-sm font-medium text-white hover:bg-[#9b1632]"
            >
              <Save size={17} />
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

export default function EditPropertyPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <EditPropertyContent />
    </Suspense>
  );
}
