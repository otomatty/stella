// 問題
// 飲み物の注文を集計する。型を1つ、関数を4つ書き、すべて export する。
//
// 1. 型 Size
//   "S"、"M"、"L" のどれか
//
// 2. priceOf
//   引数: size（Size）
//   戻り値: number
//     size が "S" → 300
//     size が "M" → 400
//     size が "L" → 500
//   例: priceOf("M") → 400
//
// 3. parseSize
//   引数: text（string）
//   戻り値: Size | undefined
//     整えた text が "S"、"M"、"L" のどれか → その値
//     それ以外（空文字も含む） → undefined
//   条件: text の前後の空白を除き、英字を大文字にする
//   例: parseSize(" m ") → "M"
//   例: parseSize("XL") → undefined
//
// 4. upsize
//   引数: size（Size）
//   戻り値: Size
//     size が "S" → "M"
//     size が "M" → "L"
//     size が "L" → "L"
//   例: upsize("L") → "L"
//
// 5. drinkTotal
//   引数: orders（readonly { size: string; count: number; upgrade?: boolean }[]）
//   戻り値: number | "注文エラー"
//     サイズが読めないか、個数が正の整数でない行が1件でもある → "注文エラー"
//     それ以外 → 各行の単価と個数を掛けた金額の合計。空の配列なら 0
//   条件:
//     - サイズは parseSize で読み取る
//     - upgrade が true の行だけ upsize でサイズを上げる
//     - 単価は変更後のサイズを priceOf に渡して求める
//   例:
//     orders: [{ size: " s ", count: 2, upgrade: true }, { size: "L", count: 1, upgrade: true }]
//     結果: 1300
//   例: drinkTotal([{ size: "S", count: 0.5 }]) → "注文エラー"
//   （図は Web の問題ページにあります）
//
// 復習 問10、問16、問20、02章Q01問9、02章Q02問6、03章Q01問16

export type Size = unknown;

export function priceOf() {}

export function parseSize() {}

export function upsize() {}
