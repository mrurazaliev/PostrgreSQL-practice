"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { api } from "./api";
import type { FormState } from "./types";

async function getError(res: Response) {
  const data = await res.json().catch(() => null);
  return data?.message ?? "Что-то пошло не так";
}

export async function createNote(prevState: FormState, formData: FormData): Promise<FormState> {
  const title = String(formData.get("title") ?? "");
  const body = String(formData.get("body") ?? "");

  if (!title.trim()) {
    return { error: "Введите заголовок", title, body };
  }

  const res = await fetch(`${api}/api/notes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, body }),
  });

  if (!res.ok) {
    return { error: await getError(res), title, body };
  }

  revalidatePath("/notes");
  return { error: null, title: "", body: "" };
}

export async function updateNote(id: number, prevState: FormState, formData: FormData): Promise<FormState> {
  const title = String(formData.get("title") ?? "");
  const body = String(formData.get("body") ?? "");
  const done = formData.get("done") === "on";

  if (!title.trim()) {
    return { error: "Введите заголовок", title, body };
  }

  const res = await fetch(`${api}/api/notes/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, body, done }),
  });

  if (!res.ok) {
    return { error: await getError(res), title, body };
  }

  revalidatePath("/notes");
  revalidatePath(`/notes/${id}`);
  redirect("/notes");
}

export async function toggleNote(id: number, done: boolean) {
  await fetch(`${api}/api/notes/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ done }),
  });
  revalidatePath("/notes");
}

export async function deleteNote(id: number) {
  await fetch(`${api}/api/notes/${id}`, { method: "DELETE" });
  revalidatePath("/notes");
  redirect("/notes");
}
