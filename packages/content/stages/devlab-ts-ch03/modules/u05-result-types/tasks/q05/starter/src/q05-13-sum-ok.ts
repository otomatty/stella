// 問13 成功の value だけを合計する
//     例: sumOk([{ ok: true, value: 1 }, 失敗, { ok: true, value: 2 }]) → 3
// 引数と戻り値に型注釈を付ける。
// 定義済みの Result 型を使う。
// ok で成功か失敗かを見分ける。
//
// 追加する関数も同じファイルから export します。
// averageOk(results: readonly Result[]): Result
// sumOk を使い成功した値だけの平均を成功として返します。空か失敗のみなら「成功なし」の失敗です。
// 0の成功も数えます。
// 例 averageOk([{ok:true,value:0},{ok:false,error:"x"},{ok:true,value:5}]) → {ok:true,value:2.5}
//
// 復習 問10、問11、問12、03章Q03問13

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function sumOk() {}
