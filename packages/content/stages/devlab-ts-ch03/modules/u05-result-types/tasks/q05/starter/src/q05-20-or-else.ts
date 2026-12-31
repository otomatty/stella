// 問20 再試行の結果を選び合計の下限も検査する
//
// 関数を3つ作り、どれも同じファイルから export します。
//
// ## 1. `orElse`
//
// 2つの結果から、優先する結果を選んで返します。
//
// | `first` | 返す値 |
// | --- | --- |
// | 成功 | `first` |
// | 失敗 | `second` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Result` 型を使う
// - `ok` で成功か失敗かを見分ける
//
// **例**
//
// ```ts
// orElse({ ok: false, error: "x" }, { ok: true, value: 2 })
// → { ok: true, value: 2 }
// ```
//
// ## 2. `recoverTotal`
//
// 各組で選んだ結果から、合計の成功か、最初に失敗した組の再試行の失敗を返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// recoverTotal(attempts: readonly [Result, Result][]): Result
// ```
//
// 1. 各組の1つ目を初回、2つ目を再試行として、組ごとに `orElse` で結果を選びます。
// 2. 入力順に見て、初回も再試行も失敗した組があれば、最初の組の再試行の失敗をそのまま返します。
// 3. 全組で成功を選べたら、選んだ値の合計を成功の結果に入れて返します。
//
// - 組が1つもなければ、合計が `0` の成功を返します。
//
// **例**
//
// ```ts
// recoverTotal([
//   [{ ok: true, value: 0 }, { ok: true, value: 99 }],
//   [{ ok: false, error: "失敗" }, { ok: true, value: 4 }],
// ])
// → { ok: true, value: 4 }
// ```
//
// ## 3. `checkTotal`
//
// `recoverTotal` の結果を受けて、合計が `min` 以上かを確かめた結果を返します。
//
// ```ts
// checkTotal(attempts: readonly [Result, Result][], min: number): Result
// ```
//
// | `recoverTotal` の結果 | 返す値 |
// | --- | --- |
// | 失敗 | その失敗をそのまま返す |
// | 成功で、合計が `min` より小さい | 失敗。エラー文は問17と同じ `"<min>未満です"` の形 |
// | 成功で、合計が `min` 以上 | 合計の成功をそのまま返す |
//
// - `<min>` には `min` の数値を入れます。
//
// **例**
//
// ```ts
// checkTotal(
//   [[{ ok: false, error: "初回" }, { ok: true, value: 2 }]],
//   3,
// )
// → { ok: false, error: "3未満です" }
// ```
//
// 復習 問12、問17、問19、02章Q06問17、03章Q02問17、03章Q03問13、03章Q04問16

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function orElse() {}
