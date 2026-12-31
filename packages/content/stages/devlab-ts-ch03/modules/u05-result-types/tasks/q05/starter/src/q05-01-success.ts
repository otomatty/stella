// 問1 value を持つ成功の Result を作る
//
// 受け取った数値を、成功の結果に入れて返します。
//
// （図は Web の問題ページにあります）
//
// | `Result` の種類 | 入っているもの | 値の例 |
// | --- | --- | --- |
// | 成功 | `ok: true` と、数値の `value` | `{ ok: true, value: 3 }` |
// | 失敗 | `ok: false` と、エラー文の `error` | `{ ok: false, error: "だめ" }` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Result` 型を使う
//
// **例**
//
// ```ts
// success(3)
// → { ok: true, value: 3 }
// ```

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function success() {}
