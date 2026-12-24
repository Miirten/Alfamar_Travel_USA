import { Suspense } from "react";
import Link from "next/link";
import { getTours } from "@/lib/tours";
import TourCard from "@/components/TourCard";

async function TourList() {
  const tours = await getTours();

  if (tours.length === 0) {
    return <p className="text-gray-600">No tours available yet.</p>;
  }

  return (
    <div className="tour-list mt-8">
      {tours.map((tour) => (
        <TourCard key={tour.id} tour={tour} />
      ))}
    </div>
  );
}

export default function ToursPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">Our Tours</h1>
      <p className="mt-2 text-lg text-gray-600">
        Hover over our tours for a preview, or click to see every detail.
      </p>

      <Suspense fallback={<p className="mt-8 text-gray-500">Loading tours…</p>}>
        <TourList />
      </Suspense>

      <Link
        href="/"
        className="mt-10 inline-block rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
      >
        ← Back to home
      </Link>
    </main>
  );
}