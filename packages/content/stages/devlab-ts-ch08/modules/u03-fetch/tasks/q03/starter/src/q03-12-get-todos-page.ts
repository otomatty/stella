// 問12 `${API}/todos?page=2&per_page=10` の形の URL で取得し、Todo の配列を返す。
// クエリは URLSearchParams で作る。形が違えば "TODO の形が違います" の Error
//     例: getTodosPage(2, 10) → `${API}/todos?page=2&per_page=10` を取得する
// fetch と async・await を使ってください。
// res.json() の結果を unknown 型の変数に入れ、形を確かめてから使ってください。
// TODO の形は定義済みの isTodo で確かめてください。
// 問5と同様に res.ok が false なら本文を読む前に Error を投げます。
// メッセージは「HTTP 503」のように実際のステータスを使います。
//
// 追加する関数も同じファイルから export します。
// async function openTitles(pages: readonly number[], perPage: number): Promise<string[]>
// getTodosPage で各ページを同時に取得し、指定されたページ順で未完了のタイトルだけを返します。
// getTodosPage は async function で宣言してください。
//
// 復習 問8、問9、問10、08章Q01問13、08章Q02問10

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

export function getTodosPage() {}
