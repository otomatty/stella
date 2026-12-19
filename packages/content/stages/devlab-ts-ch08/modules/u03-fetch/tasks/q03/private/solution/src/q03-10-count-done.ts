// 問10 `${API}/todos` を取得し、done が true の TODO の数を返す。形が違えば "TODO の形が違います" の Error
//     例: countDone() → 1 で解決する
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

export async function countDone(): Promise<number> {
  const res = await fetch(`${API}/todos`);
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
  return items.filter((todo) => todo.done).length;
}

export async function checkGoal(goal: number): Promise<{ done: number; reached: boolean }> {
  const done = await countDone();
  return { done, reached: done >= goal };
}
