import "server-only";
import { cookies } from "next/headers";

export type CartItem = { tourId: number; tickets: number };

const COOKIE = "cart";

export async function getCart(): Promise<CartItem[]> {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return [];
  try {
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data
      .filter(
        (i) =>
          Number.isInteger(i?.tourId) && i.tourId > 0 &&
          Number.isInteger(i?.tickets) && i.tickets >= 1 && i.tickets <= 20
      )
      .map((i) => ({ tourId: i.tourId, tickets: i.tickets }));
  } catch {
    return [];
  }
}

export async function saveCart(items: CartItem[]) {
  (await cookies()).set(COOKIE, JSON.stringify(items), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearCart() {
  (await cookies()).delete(COOKIE);
}