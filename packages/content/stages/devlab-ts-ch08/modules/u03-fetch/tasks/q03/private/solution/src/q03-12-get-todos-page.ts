// 問12 `${API}/todos?page=2&per_page=10` の形の URL で取得し、Todo の配列を返す。クエリは URLSearchParams で作る。形が違えば "TODO の形が違います" の Error
//     例: getTodosPage(2, 10) → `${API}/todos?page=2&per_page=10` を取得する
// fetch と async・await を使ってください。
// res.json() の結果を unknown 型の変数に入れ、形を確かめてから使ってください。
// TODO の形は定義済みの isTodo で確かめてください。

export const API = "https://api.example.com";

export type Todo = { id: number; title: string; done: boolean };

export function isTodo(value: unknown): value is Todo {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    "title" in value &&
    typeof value.title === "string" &&
    "done" in value &&
    typeof value.done === "boolean"
  );
}

export async function getTodosPage(page: number, perPage: number): Promise<Todo[]> {
  const query = new URLSearchParams({ page: String(page), per_page: String(perPage) });
  const res = await fetch(`${API}/todos?${query.toString()}`);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const data: unknown = await res.json();
  if (!Array.isArray(data)) {
    throw new Error("TODO の形が違います");
  }
  const items: readonly unknown[] = data;
  if (!items.every(isTodo)) {
    throw new Error("TODO の形が違います");
  }
  return [...items];
}

export async function openTitles(pages: readonly number[], perPage: number): Promise<string[]> {
  const lists = await Promise.all(pages.map((page) => getTodosPage(page, perPage)));
  return lists
    .flat()
    .filter((todo) => !todo.done)
    .map((todo) => todo.title);
}
