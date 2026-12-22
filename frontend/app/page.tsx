import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-xl p-8">
      <h1 className="text-2xl font-bold">Notes</h1>
      <p className="text-gray-500">Next.js + Express + PostgreSQL</p>
      <Link href="/notes" className="mt-4 inline-block underline">
        Открыть заметки →
      </Link>
    </main>
  );
}
