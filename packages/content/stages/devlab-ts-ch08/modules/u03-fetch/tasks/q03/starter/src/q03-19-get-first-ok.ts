// 問19 urls を前から順番に取得し、最初に ok だったものの本文の文字列を返す（それより後ろは取得しない）。
// どれも ok でなければ "取得できませんでした" の Error
//     例: getFirstOk([404 の url, 200 の url, …]) → 2つ目の本文で解決する
// fetch と async・await を使ってください。
// 通信が失敗した URL も飛ばして次を試します。本文を読み取れなかった場合も同じ扱いです。
//
// 追加する関数も同じファイルから export します。
// async function mirrorTexts(groups: readonly (readonly string[])[]): Promise<(string | undefined)[]>
// グループ内は getFirstOk で1件ずつ、グループ間は同時に実行します。
// 取得できなかった組には undefined を入れ、元のグループ順で返します。
// getFirstOk は async function で宣言してください。
//
// 復習　問12、問17、問18、08章Q01問16、08章Q02問16

export const API = "https://api.example.com";

export function getFirstOk() {}
