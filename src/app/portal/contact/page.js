
"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Globe2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

import { properties } from "@/app/lib/properties";

export default function ContactPage() {
  const searchParams = useSearchParams();

  const propertyId = searchParams.get("property");

  const selectedProperty = properties.find(
    (property) => property.id === propertyId
  );

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    enquiryType: "Investment Opportunity",
    budget: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    }

    if (!formData.budget) {
      newErrors.budget = "Please select your investment budget.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your enquiry message.";
    }

    return newErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      // Prototype submission: simulate a successful enquiry.
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const enquiry = {
        ...formData,
        propertyId: selectedProperty?.id || null,
        propertyName: selectedProperty?.name || null,
        submittedAt: new Date().toISOString(),
      };

      console.log("New investment enquiry:", enquiry);

      setSubmitted(true);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        company: "",
        enquiryType: "Investment Opportunity",
        budget: "",
        message: "",
      });

      setErrors({});
    } catch {
      setErrors({
        submit: "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const contactDetails = [
    {
      icon: Mail,
      title: "Email",
      value: "investments@knightfrank.com",
      href: "mailto:investments@knightfrank.com",
    },
    {
      icon: Phone,
      title: "Telephone",
      value: "Contact our advisory team",
      href: "mailto:investments@knightfrank.com",
    },
    {
      icon: Globe2,
      title: "Global Reach",
      value: "International Investment Markets",
      href: null,
    },
    {
      icon: Clock,
      title: "Availability",
      value: "Monday – Friday",
      href: null,
    },
  ];

  return (
    <div className="space-y-12">

      {/* Page Heading */}
      <section className="border-b border-gray-200 pb-10">

        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-brand">
          Contact & Investment Advisory
        </p>

        <h1 className="heading-font max-w-3xl text-4xl leading-tight sm:text-5xl">
          Let&apos;s discuss your next investment opportunity.
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-600">
          Connect with our investment advisory team to discuss
          commercial real estate opportunities and investment
          strategies across international markets.
        </p>

      </section>

      {/* Contact Information and Form */}
      <section className="grid gap-12 lg:grid-cols-3">

        {/* Contact Information */}
        <aside className="lg:col-span-1">

          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand">
            Get in touch
          </p>

          <h2 className="heading-font text-3xl">
            Contact our team
          </h2>

          <p className="mt-4 text-sm leading-7 text-gray-600">
            Whether you are exploring a new investment or seeking
            further information about an existing opportunity,
            our advisory team is here to assist.
          </p>

          <div className="mt-9 space-y-7">

            {contactDetails.map((detail) => {
              const Icon = detail.icon;

              return (
                <div key={detail.title} className="flex gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand/5">
                    <Icon size={20} className="text-brand" />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      {detail.title}
                    </h3>

                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="mt-1 block text-sm text-gray-500 hover:text-brand"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm text-gray-500">
                        {detail.value}
                      </p>
                    )}
                  </div>

                </div>
              );
            })}

          </div>

          {/* Advisory Message */}
          <div className="mt-10 rounded-xl bg-gray-950 p-6 text-white">

            <Building2 size={26} className="text-white/80" />

            <h3 className="heading-font mt-5 text-2xl">
              Investment Advisory
            </h3>

            <p className="mt-3 text-sm leading-7 text-white/70">
              Explore carefully selected commercial real estate
              opportunities supported by market knowledge and
              investment expertise.
            </p>

          </div>

        </aside>

        {/* Enquiry Form */}
        <div className="lg:col-span-2">

          <div className="rounded-xl border border-gray-200 bg-white p-6 sm:p-9">

            <div className="mb-8">

              <p className="text-sm font-semibold uppercase tracking-widest text-brand">
                Send an enquiry
              </p>

              <h2 className="heading-font mt-3 text-3xl">
                How can we help you?
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Complete the form below and share your investment
                requirements with our advisory team.
              </p>

            </div>

            {/* Selected Property */}
            {selectedProperty && (
              <div className="mb-7 rounded-lg border border-brand/20 bg-brand/5 p-4">

                <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                  Enquiring about
                </p>

                <h3 className="mt-2 font-semibold">
                  {selectedProperty.name}
                </h3>

                <p className="mt-1 text-sm text-gray-600">
                  {selectedProperty.id} · {selectedProperty.city},{" "}
                  {selectedProperty.country}
                </p>

              </div>
            )}

            {submitted ? (

              <div className="rounded-xl bg-green-50 px-6 py-12 text-center">

                <CheckCircle2
                  size={48}
                  className="mx-auto text-green-600"
                />

                <h3 className="heading-font mt-5 text-2xl">
                  Thank you for your enquiry!
                </h3>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-600">
                  Your enquiry has been processed in this prototype.
                  No email or external notification has been sent.
                </p>

                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-7 font-semibold text-brand hover:text-brand-hover"
                >
                  Submit another enquiry
                </button>

              </div>

            ) : (

              <form onSubmit={handleSubmit} noValidate>

                <div className="grid gap-5 sm:grid-cols-2">

                  {/* Full Name */}
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Full Name *
                    </label>

                    <input
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-brand"
                    />

                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Email Address *
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-brand"
                    />

                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Phone Number *
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+971 50 000 0000"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-brand"
                    />

                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Company */}
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Company
                    </label>

                    <input
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Company name (optional)"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-brand"
                    />
                  </div>

                  {/* Enquiry Type */}
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Enquiry Type *
                    </label>

                    <select
                      name="enquiryType"
                      value={formData.enquiryType}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-brand"
                    >
                      <option value="Investment Opportunity">
                        Investment Opportunity
                      </option>
                      <option value="Property Information">
                        Property Information
                      </option>
                      <option value="Investment Advisory">
                        Investment Advisory
                      </option>
                      <option value="Partnership">
                        Partnership
                      </option>
                      <option value="Other">
                        Other
                      </option>
                    </select>
                  </div>

                  {/* Budget */}
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Investment Budget *
                    </label>

                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-brand"
                    >
                      <option value="">Select your budget</option>
                      <option value="Below $1 Million">
                        Below $1 Million
                      </option>
                      <option value="$1M - $5M">
                        $1M - $5M
                      </option>
                      <option value="$5M - $10M">
                        $5M - $10M
                      </option>
                      <option value="$10M - $50M">
                        $10M - $50M
                      </option>
                      <option value="$50M+">
                        $50M+
                      </option>
                      <option value="Not Decided">
                        Not Decided
                      </option>
                    </select>

                    {errors.budget && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.budget}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="sm:col-span-2">

                    <label className="mb-2 block text-sm font-medium">
                      Your Message *
                    </label>

                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell us about your investment requirements..."
                      className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-brand"
                    />

                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.message}
                      </p>
                    )}

                  </div>

                </div>

                {errors.submit && (
                  <p className="mt-4 text-sm text-red-600">
                    {errors.submit}
                  </p>
                )}

                {/* Submit */}
                <div className="mt-7">

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-brand px-7 py-4 font-semibold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {isSubmitting ? (
                      "Submitting..."
                    ) : (
                      <>
                        Submit Enquiry
                        <ArrowRight size={18} />
                      </>
                    )}
                  </button>

                  <p className="mt-4 text-xs leading-6 text-gray-400">
                    * Required fields. Your information is used for
                    this prototype&apos;s enquiry workflow.
                  </p>

                </div>

              </form>

            )}

          </div>

        </div>

      </section>

    </div>
  );
}
