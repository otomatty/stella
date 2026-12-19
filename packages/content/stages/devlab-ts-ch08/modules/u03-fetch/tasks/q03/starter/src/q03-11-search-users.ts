// 問11 `${API}/users?q=キーワード` を取得し、User の配列を返す。
// キーワードは encodeURIComponent で変換する。形が違えば "ユーザーの形が違います" の Error
//     例: searchUsers("山田") → `${API}/users?q=%E5%B1%B1%E7%94%B0` を取得する
// fetch と async・await を使ってください。
// res.json() の結果を unknown 型の変数に入れ、形を確かめてから使ってください。
// ユーザーの形は定義済みの isUser で確かめてください。
// 問5と同様に res.ok が false なら本文を読む前に Error を投げます。
// メッセージは「HTTP 503」のように実際のステータスを使います。
//
// 追加する関数も同じファイルから export します。
// async function searchNames(keyword: string): Promise<string[]>
// キーワードの前後の空白を除き、空なら通信せず []、
// それ以外は searchUsers で取得した名前を初出順に1度ずつ返します。
// searchUsers は async function で宣言してください。
//
// 復習　問8、問9、問10、07章Q01問17、08章Q02問10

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

export function searchUsers() {}
