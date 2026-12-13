
import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";

import InvestmentMapLoader from "@/app/components/InvestmentMapLoader";

export default function InvestmentMapPage() {
  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/portal/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-brand">
          <MapPin size={16} />
          Global Property Locations
        </p>

        <h1 className="heading-font text-4xl sm:text-5xl">
          Investment Map
        </h1>

        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-600">
          Explore our global commercial real estate opportunities
          and discover investment locations around the world.
        </p>
      </div>

      <InvestmentMapLoader />

      <p className="text-sm text-gray-500">
        Map markers show approximate city-centre locations for
        demonstration purposes. They do not represent verified
        property addresses.
      </p>
    </div>
  );
}
