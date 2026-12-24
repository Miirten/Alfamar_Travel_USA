"use client";

import { useActionState } from "react";
import { checkout } from "@/app/cart/actions";

export default function CheckoutButton() {
  const [state, formAction, pending] = useActionState(checkout, undefined);

  return (
    <form action={formAction} className="mt-6">
      {state?.error && <p className="mb-3 text-sm text-red-600">{state.error}</p>}
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {pending ? "Booking…" : "Checkout"}
      </button>
    </form>
  );
}