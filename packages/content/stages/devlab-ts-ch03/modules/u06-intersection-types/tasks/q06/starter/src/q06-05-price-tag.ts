// 問5 商品名と価格を値札の形にする
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Named 型と Priced 型は定義済み。
//
// priceTag
//   引数: item（Named & Priced）
//   戻り値: string
//     "りんご 150円" の形。名前と価格の間は半角スペース1つ
//     価格が0でも "0円" と表示する
//   条件:
//     - function で宣言する
//     - 引数の型に Named & Priced と書く
//   例: priceTag({ name: "水", price: 0 }) → "水 0円"
//
// 復習 問1、問2、02章Q01問7

export type Named = { name: string };

export type Priced = { price: number };

export function priceTag() {}
