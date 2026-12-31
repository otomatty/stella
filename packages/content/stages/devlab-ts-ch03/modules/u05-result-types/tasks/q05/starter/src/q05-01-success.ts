// 問1 数値を成功の結果に包む
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Result 型は定義済み（ok で成功と失敗を見分ける）。
//
// success
//   引数: value（number）
//   戻り値: Result
//     ok → true
//     value → 引数の value（0 や負の小数もそのまま）
//   例: success(0) → { ok: true, value: 0 }
//   （図は Web の問題ページにあります）

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function success() {}
