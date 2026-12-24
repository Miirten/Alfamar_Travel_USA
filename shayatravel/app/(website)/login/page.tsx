import Link from "next/link";
import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-md px-6 py-16">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
        Sign in
      </h1>
      <p className="mt-2 text-gray-600">
        Welcome back. Enter your details to access your account.
      </p>

      <LoginForm />

      <p className="mt-6 text-sm text-gray-600">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="font-semibold text-blue-600 hover:underline">
          Create one
        </Link>
      </p>

      <Link href="/" className="mt-4 inline-block text-sm text-gray-500 hover:underline">
        ← Back to home
      </Link>
    </main>
  );
}