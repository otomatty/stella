// 問題
// ID を整えて一覧を作る。型を1つ、関数を3つ書き、すべて export する。
//
// 1. 型 Id
//   文字列または数値
//
// 2. normalizeId
//   引数: id（Id）
//   戻り値: string
//     id が数値 → 6文字に足りなければ先頭を "0" で埋めた文字列
//     id が文字列 → 前後の空白を除き、英字を大文字にした文字列
//   条件:
//     - typeof id === "number" で場合を分ける
//     - 数値を文字列にしたあと padStart を使う
//   例: normalizeId(42) → "000042"
//   例: normalizeId(" ab-01 ") → "AB-01"
//
// 3. joinIds
//   引数: ids（readonly Id[]）
//   戻り値: string
//     入力順に normalizeId で整え、", " でつないだ文字列。空の配列なら ""
//   例: joinIds([7, "x-9"]) → "000007, X-9"
//
// 4. idReport
//   引数: ids（readonly Id[]）
//   戻り値: { text: string; rejected: number[] }
//     text → 採用した元の ID を入力順に joinIds に渡した結果
//     rejected → 除いた ID の位置（0始まり、入力順）
//   条件: normalizeId の結果が空か、同じ結果が先に出た ID を除く
//   例:
//     ids: [7, " 000007 ", " AA ", "aa", " ", "7"]
//     結果: { text: "000007, AA, 7", rejected: [1, 3, 4] }
//   例: idReport([]) → { text: "", rejected: [] }
//   （図は Web の問題ページにあります）
//
// 復習 問9、問17、問18、01章Q05問9、02章Q05問14、02章Q06問20

export type Id = unknown;

export function normalizeId() {}

export function joinIds() {}
