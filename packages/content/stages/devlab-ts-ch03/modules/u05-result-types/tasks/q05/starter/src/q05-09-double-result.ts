// 問9 成功なら value を2倍にした成功、失敗ならそのまま返す
//
// | 受け取る結果 | 返す値 |
// | --- | --- |
// | 成功 | `value` を2倍にした成功 |
// | 失敗 | 受け取った失敗をそのまま返す |
//
// - 受け取った結果は書き換えません。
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
// doubleResult({ ok: true, value: 4 })
// → { ok: true, value: 8 }
// ```
//
// 復習 問1、問4、03章Q01問4

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function doubleResult() {}
