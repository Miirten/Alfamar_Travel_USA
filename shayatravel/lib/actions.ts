"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { apiLogin, apiSignup } from "@/lib/customers";
import { createSession, destroySession } from "@/lib/session";

export type FormState = { error?: string } | undefined;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;



export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!emailRe.test(email)) return { error: "Enter a valid email address." };
  if (!password) return { error: "Enter your password." };

    const result = await apiLogin(email, password);
  if (!result.ok) {
    return { error: result.error ?? "Incorrect email or password." };
  }

  await createSession(result.token);
  redirect("/account");
}

export async function signup(_prev: FormState, formData: FormData): Promise<FormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");

  if (name.length < 2) return { error: "Enter your name." };
  if (!emailRe.test(email)) return { error: "Enter a valid email address." };
  if (password.length < 8) return { error: "Password must be at least 8 characters." };
  if (password !== confirm) return { error: "Passwords don't match." };

  const result = await apiSignup(name, email, password);
  if (!result.ok) {
    return { error: result.error ?? "Could not create account." };
  }
  await createSession(result.token);

  redirect("/account");
}

export async function logout() {
  await destroySession();
  redirect("/login");
}
