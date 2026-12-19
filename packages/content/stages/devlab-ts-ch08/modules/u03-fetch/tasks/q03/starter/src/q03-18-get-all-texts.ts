// 問18 urls をすべて同時に取得し（Promise.all）、本文の文字列の配列を返す
//     例: getAllTexts([url1, url2]) → ["a", "b"] で解決する
// fetch と async・await を使ってください。
// 取得に1つでも HTTP エラーがあれば、入力順で最初の HTTP エラーについて Error("HTTP 503")
// のように実際のステータスを入れて投げます。
//
// 追加する関数も同じファイルから export します。
// async function textRows(urls: readonly string[], accept: (s: string) => boolean): Promise<{
// url: string; text: string }[]>
// getAllTexts で取得後、前後の空白を除いた本文を順に判定し、合うものだけを元の URL と組にして返します。
// getAllTexts は async function で宣言してください。
//
// 復習　問12、問16、問17、08章Q01問13、08章Q02問19

export const API = "https://api.example.com";

export function getAllTexts() {}
