"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createBooking } from "@/lib/bookings";
import { getCart, saveCart, clearCart } from "@/lib/cart";
import { getCurrentCustomer } from "@/lib/session";

export type CheckoutState = { error?: string } | undefined;

export async function addToCart(formData: FormData) {
  const tourId = Number(formData.get("tourId"));
  const tickets = Number(formData.get("tickets") ?? 1);

  if (!Number.isInteger(tourId) || tourId < 1) return;
  if (!Number.isInteger(tickets) || tickets < 1 || tickets > 20) return;

  const cart = await getCart();
  const existing = cart.find((i) => i.tourId === tourId);
  if (existing) {
    existing.tickets = Math.min(20, existing.tickets + tickets);
  } else {
    cart.push({ tourId, tickets });
  }

  await saveCart(cart);
  redirect("/cart");
}

export async function removeFromCart(formData: FormData) {
  const tourId = Number(formData.get("tourId"));
  const cart = await getCart();
  await saveCart(cart.filter((i) => i.tourId !== tourId));
  revalidatePath("/cart");
}

export async function checkout(
  _prev: CheckoutState,
  _formData: FormData
): Promise<CheckoutState> {
  const customer = await getCurrentCustomer();
  if (!customer) redirect("/login");

  const cart = await getCart();
  if (cart.length === 0) return { error: "Your cart is empty." };

  const failed = [];
  for (const item of cart) {
    try {
      await createBooking({
        tourId: item.tourId,
        customerId: Number(customer.id),
        numberOfTickets: item.tickets,
      });
    } catch {
      failed.push(item);
    }
  }

  if (failed.length > 0) {
    await saveCart(failed);
    revalidatePath("/cart");
    return {
      error: `${failed.length} item(s) could not be booked, possibly not enough spots left. They are still in your cart.`,
    };
  }

  await clearCart();
  revalidatePath("/account/bookings");
  redirect("/account/bookings");
}