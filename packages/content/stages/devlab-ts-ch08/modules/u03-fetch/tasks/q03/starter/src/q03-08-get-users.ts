// 問8 `${API}/users` を取得し、User の配列を返す。
// 配列でない、または User でない要素があれば "ユーザーの形が違います" の Error
//     例: getUsers() → [{ id: 1, name: "山田" }] で解決する
// fetch と async・await を使ってください。
// res.json() の結果を unknown 型の変数に入れ、形を確かめてから使ってください。
// ユーザーの形は定義済みの isUser で確かめてください。
// 問5と同様に res.ok が false なら本文を読む前に Error を投げます。
// メッセージは「HTTP 503」のように実際のステータスを使います。
// getUsers は async function で宣言してください。
//
// 復習 問6、問7、05章Q09問17、08章Q02問10

export const API = "https://api.example.com";

export type User = { id: number; name: string };

export function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    "name" in value &&
    typeof value.name === "string"
  );
}

export function getUsers() {}
