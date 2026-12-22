export default function Loading() {
  return (
    <main className="mx-auto max-w-xl space-y-2 p-8">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="h-12 animate-pulse rounded bg-gray-200" />
      ))}
    </main>
  );
}
