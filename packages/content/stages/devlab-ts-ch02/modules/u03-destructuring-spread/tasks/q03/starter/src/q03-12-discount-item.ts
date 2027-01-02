// 問12 price を percentOff パーセント引きにした新しい Item を返す
// 次の関数を function で書く。引数と戻り値に型注釈を付ける。
// Item 型は定義済み。
//
// discountItem
//   引数: item（Item）
//   引数: percentOff（number）※ 何パーセント引きにするか
//   戻り値: Item
//     price → 値引き後の価格（1円未満の端数は切り捨て）
//     id、name、stock → 元の値
//   条件:
//     - 値引き率が100なら価格は0円
//     - 値引き率が0でも、スプレッド構文で新しいオブジェクトを作る
//     - 元のオブジェクトを変えない
//   例:
//     item: { id: 1, name: "りんご", price: 150, stock: 12 }
//     percentOff: 10
//     結果: { id: 1, name: "りんご", price: 135, stock: 12 }
//   例:
//     item: { id: 1, name: "りんご", price: 150, stock: 12 }
//     percentOff: 15
//     結果: { id: 1, name: "りんご", price: 127, stock: 12 }
//   （図は Web の問題ページにあります）
//
// 復習 問2、問11、01章Q02問11

export type Item = { id: number; name: string; price: number; stock: number };

export function discountItem() {}
