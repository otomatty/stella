// 問14 成功なら「成功: 3」、失敗なら「失敗: エラーの文」を返す
//     例: resultText({ ok: false, error: "だめ" }) → "失敗: だめ"
// 引数と戻り値に型注釈を付ける。
// 定義済みの Result 型を使う。
// ok で成功か失敗かを見分ける。
//
// 追加する関数も同じファイルから export します。
// failureLines(results: readonly Result[]): string[]
// 失敗だけを並べ、元の位置を1から数えた番号と resultText の結果を半角スペースでつなぎます。
// 例 failureLines([{ok:true,value:0},{ok:false,error:"再試行"}]) → ["2 失敗: 再試行"]
//
// 復習 問5、問9、問12、02章Q05問6、03章Q04問9

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function resultText() {}
