"use client";

import { useActionState } from "react";
import type { FormState, Note } from "./types";

type Props = {
  action: (prevState: FormState, formData: FormData) => Promise<FormState>;
  note?: Note;
};

export default function NoteForm({ action, note }: Props) {
  const [state, formAction, isPending] = useActionState(action, {
    error: null,
    title: note?.title ?? "",
    body: note?.body ?? "",
  });

  return (
    <form action={formAction} className="space-y-2 rounded border p-3">
      <input
        name="title"
        defaultValue={state.title}
        placeholder="Заголовок"
        className="w-full rounded border px-3 py-2"
      />
      <textarea
        name="body"
        defaultValue={state.body}
        placeholder="Текст заметки"
        rows={3}
        className="w-full rounded border px-3 py-2"
      />

      {note && (
        <label className="flex items-center gap-2">
          <input type="checkbox" name="done" defaultChecked={note.done} />
          Выполнено
        </label>
      )}

      {state.error && <p className="text-sm text-red-500">{state.error}</p>}

      <button disabled={isPending} className="rounded bg-black px-4 py-2 text-white disabled:opacity-50">
        {isPending ? "Сохранение..." : note ? "Сохранить" : "Добавить"}
      </button>
    </form>
  );
}
