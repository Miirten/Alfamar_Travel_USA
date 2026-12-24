import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getCustomer } from "@/lib/customers";
import Link from "next/link";
import LogoutButton from "@/components/LogoutButton";

async function AccountContent() {
  const token = (await cookies()).get("access_token")?.value;
  if (!token) redirect("/login");

  const customer = await getCustomer(token);
  if (!customer) redirect("/login");

  return (
    <>
      <p className="mt-2 text-gray-600">Welcome, {customer.name}</p>

      <Link
  href="/account/bookings"
  className="inline-block rounded-full bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
>
  My bookings
</Link>

      <div className="mt-6">
        <LogoutButton />
      </div>
    </>
  );
}

export default function AccountPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
        My account
      </h1>

      <Suspense fallback={<p className="mt-2 text-gray-400">Loading your account...</p>}>
        <AccountContent />
      </Suspense>
    </main>
  );
}