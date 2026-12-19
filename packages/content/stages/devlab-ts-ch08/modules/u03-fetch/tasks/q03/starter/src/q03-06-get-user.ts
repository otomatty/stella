// 問6 `${API}/users/${id}` を取得し、isUser で確かめて User を返す。形が違えば "ユーザーの形が違います"、
// ok でなければ `HTTP 404` の Error
//     例: getUser(1) → { id: 1, name: "山田" } で解決する
// fetch と async・await を使ってください。
// res.json() の結果を unknown 型の変数に入れ、形を確かめてから使ってください。
// HTTP エラーのメッセージには実際の res.status を入れてください。
// getUser は async function で宣言してください。
//
// 復習　問4、問5、05章Q09問17、08章Q02問2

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

export function getUser() {}
