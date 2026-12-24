import Link from "next/link";

export default function HomePage() {
  return (
    <section className="flex flex-1 items-center justify-center px-6 py-24">
      <div className="max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
          Welcome to Alfamar Travel USA
        </p>

        <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">
          Your next adventure starts here.
        </h1>

        <p className="mt-6 text-lg leading-8 text-slate-600">
          Our website is taking shape. In the meantime, explore our pages
          or get in touch to start planning your next trip.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/tours"
            className="rounded-lg bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
          >
            Explore Destinations
          </Link>

          <Link
            href="/contact"
            className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}