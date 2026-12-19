// 問20 first が成功なら first、失敗なら second を返す
//     例: orElse(失敗, { ok: true, value: 2 }) → { ok: true, value: 2 }
// 引数と戻り値に型注釈を付ける。
// 定義済みの Result 型を使う。
// ok で成功か失敗かを見分ける。
//
// 追加する関数も同じファイルから export します。
// recoverTotal(attempts: readonly [Result, Result][]): Result
// 各組を [初回, 再試行] として orElse で優先する結果を決め、全組が成功なら選ばれた値の合計で成功します。
// 両方失敗なら、その最初の組の再試行の失敗を返します。空は合計0の成功です。
// 例　recoverTotal([[{ok:true,value:0},{ok:true,value:99}],[{ok:false,error:"失敗"},{ok:true,
//   value:4}]]) → {ok:true,value:4}
//
// 最後に追加する関数も同じファイルから export します。
// checkTotal(attempts: readonly [Result, Result][], min: number): Result
// 最後に recoverTotal で求めた合計を検査します。
// 失敗はそのまま、合計が min 未満の場合は問17と同じ「<min>未満です」の失敗にし、
// min 以上なら合計の成功を返します。
// 例　checkTotal([[{ok:false,error:"初回"},{ok:true,value:2}]],3) → {ok:false,error:"3未満です"}
//
// 復習　問12、問17、問19、02章Q06問17、03章Q02問17、03章Q03問13、03章Q04問16

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function orElse() {}
