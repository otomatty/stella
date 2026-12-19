// 問15 価格を確かめる。負なら「価格は0以上にしてください」、
// 整数でなければ「価格は整数にしてください」の失敗。問題なければその価格の成功
//     例: validatePrice(-1) → { ok: false, error: "価格は0以上にしてください" }
// 引数と戻り値に型注釈を付ける。
// 定義済みの Result 型を使う。
//
// 追加する関数も同じファイルから export します。
// lineTotal(price: number, quantity: number): Result
// 先に validatePrice で単価を検査し、失敗ならそのまま返します。
// 次に個数が正の整数でなければ「個数エラー」で失敗。両方正しい場合は小計で成功します。
// 例　lineTotal(0,2) → {ok:true,value:0}
//
// 復習　問8、問10、問12、02章Q01問9、03章Q04問16

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function validatePrice() {}
