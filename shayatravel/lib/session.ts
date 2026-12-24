import "server-only";
import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "node:crypto";
import { getCustomer } from "@/lib/customers";

const COOKIE = "session";
const SECRET = process.env.SESSION_SECRET!;

function sign(value: string) {
  return createHmac("sha256", SECRET).update(value).digest("base64url");
}

export async function createSession(token: string) {
  const store = await cookies();
  store.set(COOKIE, `${token}.${sign(token)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function destroySession() {
  const store = await cookies();
  store.delete(COOKIE);
}

export async function getCurrentCustomer() {
  const store = await cookies();
  const raw = store.get(COOKIE)?.value;
  if (!raw) return null;

  const dot = raw.lastIndexOf(".");
  if (dot < 0) return null;

  const token = raw.slice(0, dot);
  const given = Buffer.from(raw.slice(dot + 1));
  const expected = Buffer.from(sign(token));

  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return null;
  }
  return getCustomer(token);
}