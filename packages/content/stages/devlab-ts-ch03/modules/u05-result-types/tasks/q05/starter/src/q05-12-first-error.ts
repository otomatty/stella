// 問12 最初に見つかった失敗の error を返す。失敗がなければ undefined
//     例: firstError([成功, { ok: false, error: "x" }]) → "x"
// 引数と戻り値に型注釈を付ける。
// 定義済みの Result 型を使う。
// ok で成功か失敗かを見分ける。
//
// 追加する関数も同じファイルから export します。
// firstIssue(results: readonly Result[]): string
// firstError の結果が undefined なら「問題なし」、空文字なら「原因不明」、ほかは「要確認 」の後に文を付けます。
// 例 firstIssue([{ok:true,value:2},{ok:false,error:"数値"}]) → "要確認 数値"
//
// 復習 問5、問10、問11、03章Q03問9

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function firstError() {}
