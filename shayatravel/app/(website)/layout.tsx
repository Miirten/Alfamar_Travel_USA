import Link from "next/link";
import { Suspense } from "react";
import type { ReactNode } from "react";
import AccountLink from "@/components/AccountLink";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Tours", href: "/tours" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
  { name: "FAQ", href: "/faq" },
  { name: "Cart", href: "/cart"},
  { name: "About", href: "/about" },
];

export default function WebsiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
          <Link
            href="/"
            className="text-2xl font-bold tracking-tight text-teal-800"
          >
            Alfamar Travel USA
          </Link>

          <nav
            aria-label="Main navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-4"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-teal-700"
              >
                {item.name}
              </Link>
            ))}


            <Link
              href="/plan-your-trip"
              className="rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
            >
              Plan Your Trip
            </Link>

            <Suspense fallback={<span className="inline-block h-9 w-14" />}>
              <AccountLink />
            </Suspense>
          </nav>
        </div>
      </header>

      <main className="flex flex-1 flex-col">{children}</main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-slate-500 sm:flex-row">
          <p>
            © 2026 Alfamar Travel USA. All rights reserved.
          </p>

          <nav aria-label="Legal navigation" className="flex gap-6">
            <Link
              href="/privacy"
              className="transition-colors hover:text-teal-700"
            >
              Privacy
            </Link>

            <Link
              href="/terms"
              className="transition-colors hover:text-teal-700"
            >
              Terms
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}