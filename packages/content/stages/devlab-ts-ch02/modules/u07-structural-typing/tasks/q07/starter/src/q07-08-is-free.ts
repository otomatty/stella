// 問8 price が 0 なら true
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Product 型と Service 型は定義済み。
//
// isFree
//   引数: x（{ price: number }）
//   戻り値: boolean
//     price が0 → true
//     それ以外 → false
//   条件: price さえあれば、ほかの項目があっても受け取る
//   例: isFree({ price: 0 }) → true
//   例: isFree({ price: 150 }) → false
//
// 復習 問6、問7、01章Q03問7

export type Product = { name: string; price: number; stock: number };

export type Service = { name: string; price: number; hours: number };

export function isFree() {}
