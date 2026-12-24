import "server-only";

const BASE_URL = process.env.TRAVEL_API_URL!;
const API_KEY = process.env.TRAVEL_API_KEY!;

export async function travelApi(path: string, init: RequestInit = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      ...init.headers,
      "Content-Type": "application/json",
      "X-API-KEY": API_KEY,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Travel API error: ${response.status}`);
  }
  return response.status === 204 ? null : response.json();
}