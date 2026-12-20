// 問7 name と price から Named & Priced を作る
//     例: makeItem("りんご", 150) → { name: "りんご", price: 150 }
// 引数と戻り値に型注釈を付ける。
// 戻り値の型には Named & Priced と書く。
//
// 追加する関数も同じファイルから export します。
// saleItem(item: Named & Priced, off: number): Named & Priced
// 名前を変えず、元の価格から off 円を引いた商品を makeItem で作ります。
// 価格は0円を下限とし、元の商品は変更しません。価格と値引きは0以上の整数です。
// 例 saleItem({name:"茶",price:100},30) → {name:"茶",price:70}
// makeItem は function で宣言し、指定された引数または戻り値に & を使ってください。
//
// 復習 問2、問6、02章Q01問8

export type Named = { name: string };

export type Priced = { price: number };

export function makeItem() {}
