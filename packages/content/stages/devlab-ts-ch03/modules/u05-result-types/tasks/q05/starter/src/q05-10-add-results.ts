// 問10 2つの成功の値を足し、失敗があれば先の失敗を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Result 型は定義済み（ok で成功と失敗を見分ける）。
//
// addResults
//   引数: a（Result）
//   引数: b（Result）
//   戻り値: Result
//     a の ok が false → a
//     b の ok が false → b
//     両方の ok が true → 2つの value の合計を入れた成功
//   条件: 上から順に確かめる。成功の value が 0 でも判定は同じ
//   例:
//     a: { ok: false, error: "a" }
//     b: { ok: false, error: "b" }
//     結果: { ok: false, error: "a" }
//   （図は Web の問題ページにあります）
//
// 復習 問3、問9、03章Q04問16

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function addResults() {}
