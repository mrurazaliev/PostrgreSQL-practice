"use client";

import { deleteNote } from "./actions";

export default function DeleteButton({ id }: { id: number }) {
  return (
    <button
      onClick={() => {
        if (confirm("Удалить заметку?")) deleteNote(id);
      }}
      className="text-red-500"
    >
      Удалить
    </button>
  );
}
