// 問15 引数の位置で price と stock を分割代入し、在庫金額（価格 × 在庫）を返す
//     例: stockValue(りんご) → 1800
// 引数と戻り値には型注釈を付けます。
// 定義済みの Item 型を使います。
//
// 追加する関数も同じファイルから export します。
// projectedValue(item: Item, change: { price?: number; arrival?: number }): number
// 指定された価格と入荷数を反映したコピーを作り stockValue で評価額を求めます。
// 価格省略なら元の価格、入荷数省略なら0です。
// 例　projectedValue({id:1,name:"米",price:100,stock:2},{arrival:2}) → 400
// stockValue は function で宣言し、分割代入を使います。
//
// 復習　問4、問12、問14、02章Q01問9、02章Q02問12

export type Item = { id: number; name: string; price: number; stock: number };

export function stockValue() {}
