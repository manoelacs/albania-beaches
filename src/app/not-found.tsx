import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-wide stack">
      <h1>Beach not found</h1>
      <p>
        <Link href="/">See all beaches</Link>
      </p>
    </main>
  );
}
