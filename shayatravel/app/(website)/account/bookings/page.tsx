import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getBookingsForCustomer } from "@/lib/bookings";
import { getCurrentCustomer } from "@/lib/session";
import { cancelBookingAction } from "@/app/bookings/actions";

async function BookingsList() {
  const customer = await getCurrentCustomer();
  if (!customer) redirect("/login");

  const bookings = await getBookingsForCustomer(Number(customer.id));

  if (bookings.length === 0) {
    return (
      <p className="mt-6 text-gray-600">
        You have no bookings yet.{" "}
        <Link href="/tours" className="font-semibold text-blue-600 hover:underline">
          Browse tours
        </Link>
      </p>
    );
  }

  return (
    <ul className="mt-6 space-y-4">
      {bookings.map((b) => (
        <li
          key={b.id}
          className="flex items-center justify-between rounded-xl border p-4"
        >
          <div>
            <p className="font-semibold text-gray-900">Booking #{b.id}</p>
            <p className="text-sm text-gray-600">
              Tour #{b.tourId} · {b.numberOfTickets}{" "}
              {b.numberOfTickets === 1 ? "ticket" : "tickets"}
            </p>
            <p className="text-sm text-gray-500">
              Booked {new Date(b.createdAt).toLocaleDateString()}
            </p>
          </div>

          <form action={cancelBookingAction}>
            <input type="hidden" name="bookingId" value={b.id} />
            <button
              type="submit"
              className="rounded-full border border-red-300 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
            >
              Cancel
            </button>
          </form>
        </li>
      ))}
    </ul>
  );
}

export default function BookingsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
        My bookings
      </h1>
      <Suspense fallback={<p className="mt-6 text-gray-500">Loading bookings…</p>}>
        <BookingsList />
      </Suspense>
    </main>
  );
}