// 問11 成功の数を返す
//     例: countOk([成功, 失敗, 成功]) → 2
// 引数と戻り値に型注釈を付ける。
// 定義済みの Result 型を使う。
// ok で成功か失敗かを見分ける。
//
// 追加する関数も同じファイルから export します。
// successRate(results: readonly Result[]): number | null
// countOk を使い、成功の割合を百分率にして整数へ四捨五入します。空の場合だけ null です。
// 例　successRate([{ok:true,value:0},{ok:false,error:"x"},{ok:true,value:1}]) → 67
//
// 復習　問2、問3、問10、02章Q04問14、03章Q03問13

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function countOk() {}
