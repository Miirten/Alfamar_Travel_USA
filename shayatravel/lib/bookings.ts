import "server-only";
import { travelApi } from "@/lib/travel-api";

export type Booking = {
  id: number;
  tourId: number;
  customerId: number;
  numberOfTickets: number;
  createdAt: string;
};

export async function createBooking(input: {
  tourId: number;
  customerId: number;
  numberOfTickets: number;
}): Promise<Booking> {
  return travelApi("/api/bookings", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function getBookingsForCustomer(customerId: number): Promise<Booking[]> {
  return travelApi(`/api/bookings/customer/${customerId}`);
}

export async function cancelBooking(bookingId: number, customerId: number) {
  const booking: Booking = await travelApi(`/api/bookings/${bookingId}`);
  if (booking.customerId !== customerId) {
    throw new Error("Not your booking.");
  }
  await travelApi(`/api/bookings/${bookingId}`, { method: "DELETE" });
}