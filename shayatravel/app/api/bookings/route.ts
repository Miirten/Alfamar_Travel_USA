import { NextResponse } from "next/server";
import { travelApi } from "@/lib/travel-api";

export async function POST(request: Request) {
  const body = await request.json();

  // Validate and pick only the fields you expect before forwarding.
  const booking = {
    customerId: Number(body.customerId),
    tourId: Number(body.tourId),
    numberOfTickets: Number(body.numberOfTickets),
  };

  try {
    const created = await travelApi("/api/bookings", {
      method: "POST",
      body: JSON.stringify(booking),
    });
    return NextResponse.json(created, { status: 201 });
  } catch {
    return NextResponse.json({ message: "Booking failed" }, { status: 502 });
  }
}