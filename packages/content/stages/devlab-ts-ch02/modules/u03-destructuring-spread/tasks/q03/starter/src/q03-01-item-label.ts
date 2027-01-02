// 問1 分割代入で name と price を取り出し、「りんご 150円」の形にする
// 次の関数を function で書く。引数と戻り値に型注釈を付ける。
// Item 型は定義済み。
//
// itemLabel
//   引数: item（Item）
//   戻り値: string
//     name と price を使った "りんご 150円" の形
//   条件: 分割代入で name と price を取り出す
//   例: itemLabel({ id: 1, name: "りんご", price: 150, stock: 12 }) → "りんご 150円"
//   例: itemLabel({ id: 5, name: "水", price: 0, stock: 1 }) → "水 0円"

export type Item = { id: number; name: string; price: number; stock: number };

export function itemLabel() {}
