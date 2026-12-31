// 問2 error を持つ失敗の Result を作る
//
// 受け取ったエラー文を `error` に入れ、`ok` を `false` にして返します。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Result` 型を使う
//
// **例**
//
// ```ts
// failure("だめ")
// → { ok: false, error: "だめ" }
// ```

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function failure() {}
