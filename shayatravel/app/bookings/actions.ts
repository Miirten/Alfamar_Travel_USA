"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createBooking, cancelBooking } from "@/lib/bookings";
import { getCurrentCustomer } from "@/lib/session";

export type BookingState = { error?: string } | undefined;

export async function bookTour(_prev: BookingState, formData: FormData): Promise<BookingState> {
  const customer = await getCurrentCustomer();
  if (!customer) redirect("/login");

  const tourId = Number(formData.get("tourId"));
  const numberOfTickets = Number(formData.get("tickets"));

  if (!Number.isInteger(tourId) || tourId < 1) return { error: "Invalid tour." };
  if (!Number.isInteger(numberOfTickets) || numberOfTickets < 1 || numberOfTickets > 20) {
    return { error: "Choose between 1 and 20 tickets." };
  }

  try {
    await createBooking({
      tourId,
      customerId: Number(customer.id),
      numberOfTickets,
    });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "";
    if (msg.includes("409")) return { error: "Not enough spots left for that many tickets." };
    if (msg.includes("404")) return { error: "That tour no longer exists." };
    return { error: "Could not complete your booking." };
  }

  revalidatePath("/account");
  redirect("/account");
}

export async function cancelBookingAction(formData: FormData) {
  const customer = await getCurrentCustomer();
  if (!customer) redirect("/login");

  const bookingId = Number(formData.get("bookingId"));
  if (!Number.isInteger(bookingId) || bookingId < 1) return;

  try {
    await cancelBooking(bookingId, Number(customer.id));
  } catch {
    return;
  }

  revalidatePath("/account");
}