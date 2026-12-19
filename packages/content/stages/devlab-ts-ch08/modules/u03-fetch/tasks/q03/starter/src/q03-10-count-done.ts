// 問10 `${API}/todos` を取得し、done が true の TODO の数を返す。形が違えば "TODO の形が違います" の Error
//     例: countDone() → 1 で解決する
// fetch と async・await を使ってください。
// res.json() の結果を unknown 型の変数に入れ、形を確かめてから使ってください。
// TODO の形は定義済みの isTodo で確かめてください。
// 問5と同様に res.ok が false なら本文を読む前に Error を投げます。
// メッセージは「HTTP 503」のように実際のステータスを使います。
//
// 追加する関数も同じファイルから export します。
// async function checkGoal(goal: number): Promise<{ done: number; reached: boolean }>
// countDone を1回だけ使い、件数と目標の達成状況を返します。失敗はそのまま伝えます。
// countDone は async function で宣言してください。
//
// 復習　問8、問9、05章Q07問4、08章Q02問15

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

export function countDone() {}
