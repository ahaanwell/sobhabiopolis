import Link from "next/link";

export const metadata = {
  title: "Page Not Found | Sobha Biopolis",
  description:
    "The page you requested could not be found. Visit the Sobha Biopolis home page or explore project prices, floor plans, location and amenities.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="w-full bg-gray-50 px-4 py-16 md:py-24">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Error 404
        </p>
        <h1 className="mt-3 text-3xl md:text-5xl font-bold text-gray-900">
          Page not found
        </h1>
        <p className="mt-5 text-gray-600 leading-relaxed">
          The page you are looking for may have moved or no longer exists.
          You can return to the homepage or explore key Sobha Biopolis project
          information below.
        </p>

        <Link
          href="/"
          className="inline-block mt-7 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-dark"
        >
          Back to Homepage
        </Link>

        <nav
          aria-label="Useful project pages"
          className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3"
        >
          <Link
            href="/price"
            className="rounded-lg border border-gray-200 bg-white px-4 py-3 font-medium text-gray-800 transition-colors hover:border-primary hover:text-primary"
          >
            Price
          </Link>
          <Link
            href="/floor-plans"
            className="rounded-lg border border-gray-200 bg-white px-4 py-3 font-medium text-gray-800 transition-colors hover:border-primary hover:text-primary"
          >
            Floor Plans
          </Link>
          <Link
            href="/location"
            className="rounded-lg border border-gray-200 bg-white px-4 py-3 font-medium text-gray-800 transition-colors hover:border-primary hover:text-primary"
          >
            Location
          </Link>
          <Link
            href="/master-plan"
            className="rounded-lg border border-gray-200 bg-white px-4 py-3 font-medium text-gray-800 transition-colors hover:border-primary hover:text-primary"
          >
            Master Plan
          </Link>
          <Link
            href="/amenities"
            className="rounded-lg border border-gray-200 bg-white px-4 py-3 font-medium text-gray-800 transition-colors hover:border-primary hover:text-primary"
          >
            Amenities
          </Link>
          <Link
            href="/contact"
            className="rounded-lg border border-gray-200 bg-white px-4 py-3 font-medium text-gray-800 transition-colors hover:border-primary hover:text-primary"
          >
            Contact
          </Link>
        </nav>
      </div>
    </main>
  );
}
