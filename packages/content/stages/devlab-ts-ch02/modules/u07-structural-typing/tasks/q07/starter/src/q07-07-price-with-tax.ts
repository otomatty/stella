// 問7 税込価格を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Product 型と Service 型は定義済み。
//
// priceWithTax
//   引数: x（{ price: number }）
//   戻り値: number
//     price に10%の税を足し、1円未満の端数を切り捨てた値
//   条件: price さえあれば、Product や Service のようにほかの項目があっても受け取る
//   例: priceWithTax({ price: 150 }) → 165
//   例: priceWithTax({ price: 19 }) → 20
//
// 復習 問3、問5、01章Q01問1

export type Product = { name: string; price: number; stock: number };

export type Service = { name: string; price: number; hours: number };

export function priceWithTax() {}
