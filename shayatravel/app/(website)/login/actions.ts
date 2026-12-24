"use server";

import { redirect } from "next/navigation";
import { apiLogin } from "@/lib/customers";
import { createSession, destroySession } from "@/lib/session";

export type FormState = { error?: string };

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) return { error: "Email and password are required." };

  const result = await apiLogin(email, password);
  if (!result.ok) return { error: result.error };

  await createSession(result.token);
  redirect("/tours");
}

export async function logout() {
  await destroySession();
  redirect("/");
}