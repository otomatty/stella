// 問3 成功なら true
//
// | 受け取る結果 | 返す値 |
// | --- | --- |
// | 成功 | `true` |
// | 失敗 | `false` |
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
// isOk({ ok: true, value: 1 })
// → true
// ```
//
// 復習 問1、問2、03章Q04問16

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function isOk() {}
