import "server-only";
import { travelApi } from "@/lib/travel-api";

type LoginResult =
  | { ok: true; token: string }
  | { ok: false; error: string };

export type Customer = { id: string; name: string; email: string };

type MockRecord = Customer & { password: string };

type CustomerDto = { id: number; name: string; email: string };

const USE_MOCK = !process.env.TRAVEL_API_URL;

const globalForMock = globalThis as unknown as {
  mockCustomers?: Map<string, MockRecord>;
};

const mockCustomers =
  globalForMock.mockCustomers ??
  (globalForMock.mockCustomers = new Map<string, MockRecord>([
    [
      "test@example.com",
      {
        id: "1",
        name: "Test Customer",
        email: "test@example.com",
        password: "password123",
      },
    ],
  ]));

export async function apiLogin(
  email: string,
  password: string
): Promise<LoginResult> {
  if (USE_MOCK) {
    const user = mockCustomers.get(email.toLowerCase());
    if (user && user.password === password) {
      return { ok: true, token: `mock-${user.id}` };
    }
    return { ok: false, error: "Incorrect email or password." };
  }

  try {
    const customer: CustomerDto = await travelApi("/api/customers/login", {
      method: "POST",
      body: JSON.stringify({ email: email.toLowerCase(), password }),
    });
    return { ok: true, token: `customer-${customer.id}` };
  } catch {
    return { ok: false, error: "Incorrect email or password." };
  }
}

export async function apiSignup(
  name: string,
  email: string,
  password: string
): Promise<LoginResult> {
  if (USE_MOCK) {
    const key = email.toLowerCase();
    if (mockCustomers.has(key)) {
      return { ok: false, error: "An account with that email already exists." };
    }
    const id = String(mockCustomers.size + 1);
    mockCustomers.set(key, { id, name, email: key, password });
    return { ok: true, token: `mock-${id}` };
  }

  try {
    const created: CustomerDto = await travelApi("/api/customers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email: email.toLowerCase(), password }),
    });
    return { ok: true, token: `customer-${created.id}` };
    } catch (error) {
    if (error instanceof Error && error.message.includes("409")) {
      return { ok: false, error: "An account with that email already exists." };
    }
    return { ok: false, error: "Could not create your account." };
  }
}

export async function getCustomer(token: string): Promise<Customer | null> {
  if (USE_MOCK) {
    const id = token.replace("mock-", "");
    for (const user of mockCustomers.values()) {
      if (user.id === id) {
        return { id: user.id, name: user.name, email: user.email };
      }
    }
    return null;
  }

  const id = token.replace("customer-", "");
  if (!/^\d+$/.test(id)) return null;

  try {
    const dto: CustomerDto = await travelApi(`/api/customers/${id}`);
    return { id: String(dto.id), name: dto.name, email: dto.email };
  } catch {
    return null;
  }
}