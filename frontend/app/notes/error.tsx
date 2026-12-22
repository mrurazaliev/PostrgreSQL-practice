"use client";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto max-w-xl p-8">
      <h2 className="text-xl font-bold">Ошибка: {error.message}</h2>
      <p className="text-gray-500">Проверьте, что backend запущен на http://localhost:5000</p>
      <button onClick={() => reset()} className="mt-4 rounded border px-4 py-2">
        Попробовать снова
      </button>
    </main>
  );
}
