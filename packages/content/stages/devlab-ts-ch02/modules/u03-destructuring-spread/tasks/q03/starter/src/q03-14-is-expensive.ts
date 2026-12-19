// 問14 引数の位置で price を分割代入し、1000円以上なら true を返す
//     例: isExpensive(りんご) → false
// 引数と戻り値には型注釈を付けます。
// 定義済みの Item 型を使います。
//
// 追加する関数も同じファイルから export します。
// freeShipping(item: Item, quantity: number): boolean
// 個数は整数です。0以下か在庫を超えれば false。個数分の合計を価格にしたコピーを作り、
// isExpensive で送料無料か調べます。
// 例　freeShipping({id:2,name:"茶",price:500,stock:2},2) → true
// isExpensive は function で宣言し、分割代入を使います。
//
// 復習　問1、問3、問12、01章Q06問16、02章Q01問9

export type Item = { id: number; name: string; price: number; stock: number };

export function isExpensive() {}
