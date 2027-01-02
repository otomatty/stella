// 問9 名前と価格を表示し、税込や無料の表示も作る
// 関数を2つ書く。どちらも export する。
// Product 型と Service 型は定義済み。
// 引数と戻り値に型注釈を付ける。
//
// 1. priceLabel
//   引数: x（{ name: string; price: number }）
//   戻り値: string
//     "りんご: 150円" の形。コロンの後ろに半角スペース1つ
//   条件: Product と Service のどちらも受け取る
//   例: priceLabel({ name: "りんご", price: 150 }) → "りんご: 150円"
//
// 2. taxLabel
//   引数: data（{ name: string; price: number }）
//   戻り値: string
//     price が0 → 名前のあとに無料と付けた "体験: 無料" の形
//     それ以外 → 消費税10%を足し、1円未満を切り捨てた価格の表示
//   条件:
//     - 名前と価格さえあれば、ほかの項目があっても受け取る
//     - 税込価格の表示には priceLabel を使う
//   例: taxLabel({ name: "本", price: 105 }) → "本: 115円"
//   例: taxLabel({ name: "体験", price: 0 }) → "体験: 無料"
//
// 復習 問7、問8、02章Q01問7、02章Q03問20

export type Product = { name: string; price: number; stock: number };

export type Service = { name: string; price: number; hours: number };

export function priceLabel() {}
