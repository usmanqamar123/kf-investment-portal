
"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ShieldCheck,
  LockKeyhole,
  CheckCircle2,
} from "lucide-react";

export default function NDARequestPage() {
  const { id } = useParams();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    acknowledgement: false,
  });

  const [submitted, setSubmitted] = useState(false);

  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value, checked, type } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim()) {
      setError("Please complete your name and email address.");
      return;
    }

    if (!form.acknowledgement) {
      setError("Please acknowledge the confidentiality statement.");
      return;
    }

    setError("");

    // Prototype submission confirmation.
    // No real NDA is signed and no data is sent to a backend.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-gray-200 p-8 text-center sm:p-12">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
          <CheckCircle2 size={34} className="text-green-600" />
        </div>

        <h1 className="heading-font mt-6 text-3xl">
          Access Request Received
        </h1>

        <p className="mt-4 leading-7 text-gray-600">
          Thank you, {form.name}. Your confidentiality access request
          for property {id} has been recorded in this prototype session.
        </p>

        <p className="mt-3 text-sm text-gray-500">
          A Knight Frank representative would normally review your
          request and contact you regarding the next steps.
        </p>

        <Link
          href={`/portal/properties/${id}`}
          className="mt-8 inline-flex rounded-lg bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-hover"
        >
          Back to Property
        </Link>

      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">

      <Link
        href={`/portal/properties/${id}`}
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover"
      >
        <ArrowLeft size={18} />
        Back to Property
      </Link>

      <div className="mb-8">

        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-red-50">
          <ShieldCheck size={28} className="text-brand" />
        </div>

        <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-brand">
          Confidentiality Request
        </p>

        <h1 className="heading-font mt-3 text-4xl">
          Request Confidential Access
        </h1>

        <p className="mt-4 leading-7 text-gray-600">
          Complete the following information to request access to
          additional confidential investment information.
        </p>

      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-gray-200 p-6 sm:p-9"
      >

        <div className="mb-8 rounded-xl bg-gray-50 p-5">

          <div className="flex items-center gap-3">
            <LockKeyhole size={20} className="text-brand" />

            <h2 className="font-semibold">
              Property Access Request
            </h2>
          </div>

          <p className="mt-3 text-sm text-gray-600">
            Property Reference: <strong>{id}</strong>
          </p>

        </div>

        <h2 className="heading-font text-2xl">
          Investor Information
        </h2>

        <div className="mt-6 space-y-5">

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Full Name *
            </label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-brand"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Email Address *
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="Enter your email address"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-brand"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Company Name
            </label>

            <input
              type="text"
              name="company"
              value={form.company}
              onChange={handleChange}
              placeholder="Enter your company name"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-brand"
            />
          </div>

        </div>

        <div className="mt-9 border-t border-gray-200 pt-7">

          <h2 className="heading-font text-2xl">
            Confidentiality Acknowledgement
          </h2>

          <p className="mt-4 text-sm leading-7 text-gray-600">
            I acknowledge that any additional investment information
            provided following this request may be confidential and
            should not be distributed or disclosed to unauthorised
            parties.
          </p>

          <label className="mt-5 flex cursor-pointer items-start gap-3">

            <input
              type="checkbox"
              name="acknowledgement"
              checked={form.acknowledgement}
              onChange={handleChange}
              className="mt-1 h-4 w-4 accent-[#d0103a]"
            />

            <span className="text-sm leading-6 text-gray-700">
              I acknowledge the confidentiality statement and
              understand that this request does not constitute
              execution of a legally binding NDA. *
            </span>

          </label>

        </div>

        {error && (
          <p className="mt-5 text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="mt-8 w-full rounded-lg bg-brand px-6 py-4 font-semibold text-white transition hover:bg-brand-hover"
        >
          Submit Access Request
        </button>


      </form>

    </div>
  );
}
