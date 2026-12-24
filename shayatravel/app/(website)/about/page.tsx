import Link from "next/link";

export default function AboutPage() {
  return (
    <main>
      <h1>About</h1>
      <p>This is the about page for my website.</p>

      <Link href="/">Back to home</Link>
    </main>
  );
}