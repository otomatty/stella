// 問20 注文時の価格と在庫を分けて更新する
// 関数を2つ書く。どちらも export する。
// Item 型は定義済み。
// 引数と戻り値に型注釈を付ける。
//
// 1. withTax
//   引数: item（Item）
//   戻り値: Item
//     item の price だけを税込価格にした商品
//     税率は10%。税込価格の1円未満の端数は切り捨て
//   条件:
//     - function で宣言する
//     - スプレッド構文で新しいオブジェクトを作る
//     - 元のオブジェクトを変えない
//   例:
//     item: { id: 1, name: "りんご", price: 150, stock: 12 }
//     結果: { id: 1, name: "りんご", price: 165, stock: 12 }
//
// 2. prepareOrder
//   引数: item（Item）
//   引数: order（{ quantity: number; price?: number }）※ 注文数と注文時の税抜単価
//   戻り値: { remaining: Item; total: number }
//     注文数が整数でない、0以下、または在庫を超える → Error を投げる（メッセージは自由）
//     それ以外 → remaining と total を返す
//   条件:
//     - remaining は、元の商品から在庫だけを注文数分減らしたコピー
//     - total は、withTax で求めた税込単価 × 注文数
//     - 単価の指定は total にだけ使う。省略なら元の価格を使う
//     - 0円の指定もそのまま使う
//     - 元の商品を変えない
//   例:
//     item: { id: 1, name: "紙", price: 19, stock: 2 }
//     order: { quantity: 2 }
//     結果: { remaining: { id: 1, name: "紙", price: 19, stock: 0 }, total: 40 }
//   例: prepareOrder({ id: 1, name: "紙", price: 19, stock: 2 }, { quantity: 1.5 }) → Error を投げる
//   （図は Web の問題ページにあります）
//
// 復習 問4、問12、問15、01章Q04問2、02章Q01問9、02章Q02問20

export type Item = { id: number; name: string; price: number; stock: number };

export function withTax() {}
