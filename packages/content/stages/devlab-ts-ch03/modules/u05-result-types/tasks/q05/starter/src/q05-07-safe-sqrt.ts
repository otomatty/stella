// 問7 平方根を返す
//
// | 受け取る数値 | 返す値 |
// | --- | --- |
// | `0` より小さい | 失敗。`error` は `"負の数です"` |
// | それ以外 | 成功。平方根を入れる |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Result` 型を使う
//
// **例**
//
// ```ts
// safeSqrt(9)
// → { ok: true, value: 3 }
// ```
//
// 復習 問2、問6、01章Q04問8

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function safeSqrt() {}
