// 問15 種類が分かる最初の例外を探す
// 関数を3つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. isRangeError
//   引数: error（unknown）
//   戻り値: boolean
//     RangeError → true
//     それ以外 → false
//   条件: instanceof RangeError で確かめる
//   例: isRangeError(new RangeError("x")) → true
//
// 2. errorKind
//   引数: error（unknown）
//   戻り値: "範囲" | "型" | "構文" | "その他"
//     isRangeError が true → "範囲"
//     TypeError → "型"
//     SyntaxError → "構文"
//     それ以外 → "その他"
//   条件: 例外と同じ名前を持つだけのオブジェクトは "その他" とする
//   例: errorKind({ name: "RangeError" }) → "その他"
//
// 3. firstKnownError
//   引数: errors（readonly unknown[]）
//   戻り値: { index: number; kind: "範囲" | "型" | "構文" } | null
//     見つかる → index に元の位置（0から）、kind に種類を入れたオブジェクト
//     見つからない → null
//   条件: 入力順に errorKind で調べ、"その他" を飛ばして最初の1件を選ぶ
//   例: firstKnownError([new Error(), 1, new TypeError()]) → { index: 2, kind: "型" }
//
// 復習 問5、問10、問11、03章Q04問2、04章Q01問5

export function isRangeError() {}
