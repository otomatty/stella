// 問17 成功で value が min 未満なら「<min>未満です」の失敗にする
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `atLeast`
//
// 2つ目の引数 `min` を基準に、受け取った結果を確かめます。
//
// | 1つ目の引数 | 返す値 |
// | --- | --- |
// | 成功で、`value` が `min` より小さい | 失敗。エラー文は `"<min>未満です"` の形 |
// | それ以外 | 受け取った結果をそのまま返す |
//
// - `<min>` には `min` の数値を入れます。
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
// atLeast({ ok: true, value: 3 }, 5)
// → { ok: false, error: "5未満です" }
// ```
//
// ## 2. `firstBelow`
//
// 最初に見つかった失敗のエラー文を返します。
//
// ```ts
// firstBelow(items: readonly Result[], min: number): string | undefined
// ```
//
// 1. `items` の先頭から順に `atLeast` で確かめます。
// 2. 元からの失敗か、値が `min` より小さいために失敗になった結果が見つかったら、その `error` を返します。
// 3. 最後まで失敗がなければ `undefined` を返します。
//
// **例**
//
// ```ts
// firstBelow(
//   [
//     { ok: true, value: 5 },
//     { ok: true, value: 4 },
//     { ok: false, error: "x" },
//   ],
//   5,
// )
// → "5未満です"
// ```
//
// 復習 問10、問12、問15、03章Q01問14、03章Q04問16

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function atLeast() {}
