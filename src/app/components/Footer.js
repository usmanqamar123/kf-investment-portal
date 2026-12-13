
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-gray-200 bg-white">

      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-12 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:px-12">

        <div className="lg:col-span-2">
          <h2 className="heading-font text-3xl text-brand">
            Knight Frank
          </h2>

          <p className="mt-4 max-w-md text-sm leading-7 text-gray-500">
            Connecting investors with exceptional commercial real estate
            opportunities across global markets.
          </p>
        </div>

        <div>
          <h3 className="mb-5 font-semibold">Explore</h3>

          <div className="flex flex-col gap-3 text-sm text-gray-500">
            <Link href="/dashboard" className="hover:text-brand">
              Dashboard
            </Link>

            <Link href="/properties" className="hover:text-brand">
              Investment Opportunities
            </Link>

            <Link href="/favourites" className="hover:text-brand">
              Saved Investments
            </Link>
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-semibold">Investor Services</h3>

          <div className="flex flex-col gap-3 text-sm text-gray-500">
            <a href="mailto:investments@knightfrank.com" className="hover:text-brand">
              Contact Advisory Team
            </a>

            <a href="mailto:investments@knightfrank.com" className="hover:text-brand">
              Request Information
            </a>
          </div>
        </div>

      </div>

      <div className="border-t border-gray-100">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-3 px-5 py-6 text-xs text-gray-400 sm:px-8 md:flex-row lg:px-12">
          <p>© {new Date().getFullYear()} Knight Frank. All rights reserved.</p>
          <p>Global Real Estate Investment Portal · Prototype</p>
        </div>
      </div>

    </footer>
  );
}
