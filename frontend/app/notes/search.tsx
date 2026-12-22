type Props = {
  q: string;
  done: string;
};

export default function Search({ q, done }: Props) {
  return (
    <form action="/notes" className="mb-4 flex gap-2">
      <input
        name="q"
        defaultValue={q}
        placeholder="Поиск по заметкам..."
        className="min-w-0 flex-1 rounded border px-3 py-2"
      />
      <select name="done" defaultValue={done} className="rounded border px-2">
        <option value="">Все</option>
        <option value="false">Активные</option>
        <option value="true">Выполненные</option>
      </select>
      <button className="rounded border px-4">Найти</button>
    </form>
  );
}
