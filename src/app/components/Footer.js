export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-5 py-5 text-center text-xs text-gray-400 sm:flex-row sm:px-8 sm:text-left lg:px-10">

        <p>
          © {new Date().getFullYear()} Knight Frank. All rights reserved.
        </p>

        <p>
          Global Real Estate Investment Portal
        </p>

      </div>
    </footer>
  );
}
