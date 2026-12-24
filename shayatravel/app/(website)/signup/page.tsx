import Link from "next/link";
import SignupForm from "@/components/SignupForm";

export default function SignupPage() {
  return (
    <main className="mx-auto max-w-md px-6 py-16">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
        Create an account
      </h1>
      <p className="mt-2 text-gray-600">
        Sign up to save tours and manage your bookings.
      </p>

      <SignupForm />

      <p className="mt-6 text-sm text-gray-600">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-blue-600 hover:underline">
          Sign in
        </Link>
      </p>

      <Link href="/" className="mt-4 inline-block text-sm text-gray-500 hover:underline">
        ← Back to home
      </Link>
    </main>
  );
}