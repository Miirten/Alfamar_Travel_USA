import Link from "next/link";
import { cookies } from "next/headers";

export default async function AccountLink() {
  const token = (await cookies()).get("access_token")?.value;

  if (!token) {
    return (
      <Link
        href="/login"
        className="text-sm font-medium text-slate-600 transition-colors hover:text-teal-700"
      >
        Sign In
      </Link>
    );
  }

  return (
    <Link
      href="/account"
      aria-label="My account"
      title="My account"
      className="flex h-9 w-9 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 hover:text-teal-700"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
      </svg>
    </Link>
  );
}