// 問14 task（ApiResult で解決する）を待ち、ok なら status を返す。ok でなければ `HTTP 500` の形の Error を投げる
//     例: assertOk(() => Promise.resolve({ ok: false, status: 500 })) → Error("HTTP 500") で失敗する
// async と await を使ってください。
//
// 追加する関数も同じファイルから export します。
// async function firstOk(tasks: readonly (() => Promise<ApiResult>)[]): Promise<number | undefined>
// 前から1件ずつ assertOk で確かめ、最初の成功でステータスを返します。どれも失敗なら undefined です。
// async function firstStatus(urls: readonly string[]): Promise<number | undefined>
// 各URLを fetch する関数にして firstOk に渡してください。前の応答が届くまで次の取得は
// 始めません。通信の失敗と ok が偽の応答を飛ばし、最初に成功した後は残りを取得しません。
// 通信はテスト側で置き換えます。例 404、通信失敗、204、200 の順なら、3回の取得で204を返します。
// assertOk は async function で宣言します。
//
// 復習 問1、問9、問13、08章Q02問16、08章Q03問19

export type ApiResult = { ok: boolean; status: number };

export function assertOk() {}
