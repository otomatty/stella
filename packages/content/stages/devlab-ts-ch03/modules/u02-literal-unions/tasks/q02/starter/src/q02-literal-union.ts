// 問題
// 飲み物のサイズを扱う関数を書いてください。
//
// 1. 型 Size を、"S"、"M"、"L" のどれかだけを表す型として定義して export する
//
// 2. priceOf(size)
//    S は 300、M は 400、L は 500 を返す
//
// 3. parseSize(text)
//    前後の空白を取り除いて大文字にし、"S"、"M"、"L" のどれかなら、その Size を返す。
//    どれでもなければ undefined を返す。引数は string、戻り値は Size | undefined
//    例: parseSize(" m ") → "M"、parseSize("XL") → undefined
//
// 4. upsize(size)
//    1つ大きいサイズを返す。L は L のまま
//
// 追加する関数も同じファイルから export します。
// drinkTotal(orders: readonly { size: string; count: number; upgrade?: boolean }[]): number | "注文エラー"
// サイズを parseSize で読み取り、upgrade が true なら upsize したサイズの priceOf
// に個数を掛けて合算します。サイズが不正か、個数が正の整数でない行が1件でもあれば「注文エラー」。空なら0です。
// 例 drinkTotal([{size:" s ",count:2,upgrade:true},{size:"L",count:1,upgrade:true}]) → 1300
//
// 復習 問10、問16、問20、02章Q01問9、02章Q02問6、03章Q01問16

export type Size = unknown;

export function priceOf() {}

export function parseSize() {}

export function upsize() {}
