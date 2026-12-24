import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTourBySlug } from "@/lib/tours";
import AddToCartForm from "@/components/AddToCartForm";

async function TourDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = await getTourBySlug(slug);

  if (!tour) notFound();

  return (
    <article>
      <div className="relative h-72 w-full overflow-hidden rounded-2xl">
        <Image
          src={tour.imageUrl}
          alt={tour.name}
          fill
          className="object-cover"
          priority
        />
      </div>

      <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900">
        {tour.name}
      </h1>
      <p className="mt-1 text-gray-600">
        {tour.location} · {tour.durationDays} days · ${tour.price.toLocaleString()}
      </p>
      <p className="mt-4 text-lg text-gray-700">{tour.description}</p>


      <AddToCartForm tourId={tour.id} />

      {tour.highlights.length > 0 && (
        <section className="mt-8">
          <h2 className="text-2xl font-bold text-gray-900">Highlights</h2>
          <ul className="mt-2 list-disc pl-6 text-gray-700">
            {tour.highlights.map((h: string) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </section>
      )}

      {tour.itinerary.length > 0 && (
        <section className="mt-8">
          <h2 className="text-2xl font-bold text-gray-900">Itinerary</h2>
          <ol className="mt-2 space-y-3">
            {tour.itinerary.map((item: { day: number; title: string; details: string }) => (
              <li key={item.day}>
                <p className="font-semibold text-gray-900">
                  Day {item.day}: {item.title}
                </p>
                <p className="text-gray-700">{item.details}</p>
              </li>
            ))}
          </ol>
        </section>
      )}
    </article>
  );
}

export default function TourPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <Suspense fallback={<p className="text-gray-500">Loading tour…</p>}>
        <TourDetail params={params} />
      </Suspense>

      <Link
        href="/tours"
        className="mt-10 inline-block rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
      >
        ← Back to tours
      </Link>
    </main>
  );
}