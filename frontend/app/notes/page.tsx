import Link from "next/link";
import { api } from "./api";
import { createNote, toggleNote } from "./actions";
import NoteForm from "./noteForm";
import Search from "./search";
import DeleteButton from "./deleteButton";
import type { NotesResponse } from "./types";

type SearchParams = Promise<{ q?: string; done?: string; page?: string }>;

async function getNotes(params: { q: string; done: string; page: number }) {
  const query = new URLSearchParams({ page: String(params.page), limit: "10" });
  if (params.q) query.set("q", params.q);
  if (params.done) query.set("done", params.done);

  const res = await fetch(`${api}/api/notes?${query}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Не удалось загрузить заметки");
  const data: NotesResponse = await res.json();
  return data;
}

export default async function NotesPage({ searchParams }: { searchParams: SearchParams }) {
  const { q = "", done = "", page = "1" } = await searchParams;
  const currentPage = Math.max(Number(page) || 1, 1);

  const { data: notes, totalCount, limit } = await getNotes({ q, done, page: currentPage });
  const pages = Math.max(Math.ceil(totalCount / limit), 1);

  const pageLink = (p: number) => {
    const query = new URLSearchParams({ page: String(p) });
    if (q) query.set("q", q);
    if (done) query.set("done", done);
    return `/notes?${query}`;
  };

  return (
    <main className="mx-auto max-w-xl p-8">
      <h1 className="text-2xl font-bold">Заметки</h1>
      <p className="mb-4 text-gray-500">Найдено: {totalCount}</p>

      <NoteForm action={createNote} />

      <div className="mt-6">
        <Search q={q} done={done} />
      </div>

      {notes.length === 0 && <p className="text-gray-500">Ничего не найдено</p>}

      <ul className="space-y-2">
        {notes.map((n) => (
          <li key={n.id} className="flex items-center gap-3 rounded border p-3">
            <form action={toggleNote.bind(null, n.id, !n.done)}>
              <button
                title={n.done ? "Вернуть в активные" : "Отметить выполненной"}
                className="flex size-6 items-center justify-center rounded border"
              >
                {n.done ? "✓" : ""}
              </button>
            </form>

            <div className="flex-1">
              <Link
                href={`/notes/${n.id}`}
                className={n.done ? "text-gray-400 line-through" : "font-semibold"}
              >
                {n.title}
              </Link>
              {n.body && <p className="text-sm text-gray-500">{n.body}</p>}
            </div>

            <DeleteButton id={n.id} />
          </li>
        ))}
      </ul>

      {pages > 1 && (
        <div className="mt-4 flex items-center justify-between">
          {currentPage > 1 ? <Link href={pageLink(currentPage - 1)} className="underline">← Назад</Link> : <span />}
          <span className="text-sm text-gray-500">
            {currentPage} / {pages}
          </span>
          {currentPage < pages ? <Link href={pageLink(currentPage + 1)} className="underline">Вперёд →</Link> : <span />}
        </div>
      )}
    </main>
  );
}
