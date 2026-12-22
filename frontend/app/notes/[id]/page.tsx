import Link from "next/link";
import { notFound } from "next/navigation";
import NoteForm from "../noteForm";
import DeleteButton from "../deleteButton";
import { updateNote } from "../actions";
import { api } from "../api";
import type { Note } from "../types";

async function getNote(params: { id: string }) {
  const response = await fetch(`${api}/api/notes/${params.id}`, { cache: "no-store" });
  if (response.status === 404 || response.status === 400) notFound();
  if (!response.ok) throw new Error("Не удалось загрузить заметку");
  const data: Note = await response.json();
  return data;
}

export default async function NotePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const note = await getNote({ id });

  return (
    <main className="mx-auto max-w-xl p-8">
      <Link href="/notes" className="underline">
        ← Все заметки
      </Link>
      <h1 className="mt-4 mb-1 text-2xl font-bold">Редактировать</h1>
      <p className="mb-4 text-sm text-gray-500">
        Создано: {new Date(note.createdAt).toLocaleString("ru-RU")}
      </p>

      <NoteForm action={updateNote.bind(null, note.id)} note={note} />

      <div className="mt-4">
        <DeleteButton id={note.id} />
      </div>
    </main>
  );
}
