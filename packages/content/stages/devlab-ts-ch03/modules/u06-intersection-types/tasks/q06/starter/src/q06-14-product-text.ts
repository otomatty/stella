// 問14 商品の型を定義し、値引きも反映できる値札を作る
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
// Named 型、Priced 型、Identified 型は定義済み。
//
// 1. 型 Product
//   名前、価格、識別番号を持つ商品
//   条件: type で Named & Priced & Identified に名前を付ける
//
// 2. productText
//   引数: product（Product）
//   戻り値: string
//     "#1 りんご 150円" の形。番号、名前、価格を半角スペースで区切る
//   例: productText({ id: 1, name: "りんご", price: 150 }) → "#1 りんご 150円"
//
// 3. saleLabel
//   引数: product（Product）
//   引数: option（{ coupon?: number }） ※ coupon は値引き額
//   戻り値: string
//     coupon がある → 値引き後の価格で作った値札。下限は0円
//     coupon がない → 元の価格で作った値札
//   条件: 値札は productText で作り、product は変更しない
//   例: saleLabel({ id: 1, name: "本", price: 100 }, { coupon: 150 }) → "#1 本 0円"
//   例: saleLabel({ id: 2, name: "茶", price: 50 }, {}) → "#2 茶 50円"
//
// 復習 問3、問5、問8、02章Q02問12、03章Q01問11

export type Named = { name: string };

export type Priced = { price: number };

export type Identified = { id: number };

// ここから下に書く
