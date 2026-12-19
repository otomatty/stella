// 問17 url を、ヘッダー Authorization: "Bearer トークン" を付けて取得し、
// 本文の文字列を返す（2つ目の引数は { headers: { Authorization: … } } だけ）
//     例: getWithToken(url, "abc") → ヘッダー Authorization: "Bearer abc" を付けて取得する
// fetch と async・await を使ってください。
// res.ok が false なら Error("HTTP 401") のように実際のステータスを入れて投げます。
//
// 追加する関数も同じファイルから export します。
// async function firstReadable(urls: readonly string[], token: string): Promise<string | undefined>
// トークンの前後の空白を除き、空なら通信せず undefined。各 URL を順に getWithToken で試し、
// エラーは飛ばします。最初に成功した本文が空文字でもそこで止まり、全件失敗なら undefined です。
// getWithToken は async function で宣言してください。
//
// 復習　問3、問14、問15、08章Q01問11、08章Q02問16

export const API = "https://api.example.com";

export function getWithToken() {}
