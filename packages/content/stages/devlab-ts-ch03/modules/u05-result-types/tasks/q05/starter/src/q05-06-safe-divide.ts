// 問6 a ÷ b を返す
//
// | 割る数 `b` | 返す値 |
// | --- | --- |
// | `0` | 失敗。`error` は `"0で割ることはできません"` |
// | それ以外 | 成功。`a` を `b` で割った値を入れる |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Result` 型を使う
//
// **例**
//
// ```ts
// safeDivide(6, 3)
// → { ok: true, value: 2 }
// ```
//
// 復習 問1、問2、01章Q06問1

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function safeDivide() {}
