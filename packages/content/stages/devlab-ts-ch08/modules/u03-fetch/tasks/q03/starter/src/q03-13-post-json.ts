// 問13 url に body を JSON で POST し、ステータスコードを返す。fetch の2つ目の引数は { method: "POST",
// headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
//     例: postJson(url, { level: "info" }) → 201 で解決する
// fetch と async・await を使ってください。
//
// 追加する関数も同じファイルから export します。
// async function postUntilError(url: string, bodies: readonly unknown[]): Promise<{ sent: number;
// error: number | null }>
// 同じ送信先に postJson で1件ずつ送ります。各応答を待ってから次を送り、200〜299以外の応答が返ったら、
// 後ろは送らずに止めます。
// sent には成功件数、error には最初に失敗したステータスを入れます。失敗がなければ error は null です。
// 通信自体の失敗は、次を送らず元のエラーで拒否します。
// 例 201、299、400の順に応答したら { sent: 2, error: 400 } で解決します。
// postJson は async function で宣言してください。
//
// 復習 問1、問2、問12、08章Q01問9、08章Q02問2

export const API = "https://api.example.com";

export function postJson() {}
