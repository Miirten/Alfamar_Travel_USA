import Link from "next/link";
import { Suspense } from "react";
import { getTours } from "@/lib/tours";
import { getCart } from "@/lib/cart";
import { removeFromCart } from "@/app/cart/actions";
import CheckoutButton from "@/components/CheckoutButton";

const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });

async function CartContents() {
  const [cart, tours] = await Promise.all([getCart(), getTours()]);

  const lines = cart.flatMap((item) => {
    const tour = tours.find((t) => Number(t.id) === item.tourId);
    return tour ? [{ item, tour }] : [];
  });

  if (lines.length === 0) {
    return (
      <p className="mt-6 text-gray-600">
        Your cart is empty.{" "}
        <Link href="/tours" className="font-semibold text-blue-600 hover:underline">
          Browse tours
        </Link>
      </p>
    );
  }

  const total = lines.reduce((sum, l) => sum + l.tour.price * l.item.tickets, 0);

  return (
    <>
      <ul className="mt-6 space-y-4">
        {lines.map(({ item, tour }) => (
          <li key={tour.id} className="flex items-center justify-between rounded-xl border p-4">
            <div>
              <p className="font-semibold text-gray-900">{tour.name}</p>
              <p className="text-sm text-gray-600">
                {item.tickets} × {money(tour.price)} = {money(tour.price * item.tickets)}
              </p>
            </div>
            <form action={removeFromCart}>
              <input type="hidden" name="tourId" value={tour.id} />
              <button type="submit" className="text-sm font-semibold text-red-600 hover:underline">
                Remove
              </button>
            </form>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-xl font-bold text-gray-900">Total: {money(total)}</p>
      <CheckoutButton />
    </>
  );
}

export default function CartPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">Your cart</h1>
      <Suspense fallback={<p className="mt-6 text-gray-500">Loading cart…</p>}>
        <CartContents />
      </Suspense>
    </main>
  );
}