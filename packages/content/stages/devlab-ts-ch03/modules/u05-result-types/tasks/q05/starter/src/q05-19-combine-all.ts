// 問19 すべて成功なら value の合計の成功。失敗があれば最初の失敗を返す
//     例: combineAll([{ ok: true, value: 1 }, { ok: true, value: 2 }]) → { ok: true, value: 3 }
// 引数と戻り値に型注釈を付ける。
// 定義済みの Result 型を使う。
// ok で成功か失敗かを見分ける。
//
// 追加する関数も同じファイルから export します。
// settle(groups: readonly (readonly Result[])[]): Result
// グループごとに combineAll を使い、成功なら合計を積み上げます。
// 失敗なら最初の失敗にグループの番号（1始まり）を付けた失敗を返します。空グループは0として数えます。
// 例　settle([[],[{ok:false,error:"不足"}]]) → {ok:false,error:"第2組 不足"}
//
// 復習　問10、問12、問13、02章Q04問1、03章Q04問16

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function combineAll() {}
