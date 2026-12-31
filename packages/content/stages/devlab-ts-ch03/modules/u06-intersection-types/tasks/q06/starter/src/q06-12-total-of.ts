// 問12 商品の価格を合計し、条件に合う商品だけの合計も求める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Named 型と Priced 型は定義済み。
//
// 1. totalOf
//   引数: items（readonly (Named & Priced)[]）
//   戻り値: number
//     全商品の price の合計。空の配列なら0
//   条件:
//     - function で宣言する
//     - 引数の型に readonly (Named & Priced)[] と書く
//   例: totalOf([{ name: "りんご", price: 150 }, { name: "みかん", price: 80 }]) → 230
//
// 2. selectedTotal
//   引数: items（readonly (Named & Priced)[]）
//   引数: cap（number | "無制限"） ※ 商品ごとの価格の上限
//   戻り値: number
//     条件に合う商品の price の合計。1件もなければ0
//   条件:
//     - cap が数値なら、price が cap 以下の商品を選ぶ
//     - cap が "無制限" なら、価格では絞らない
//     - どちらの場合も、前後の空白を除くと名前が空になる商品を除く
//     - 選んだ商品の合計は totalOf で求める
//   例:
//     items: [{ name: "茶", price: 100 }, { name: "羊羹", price: 300 }, { name: " ", price: 5 }]
//     cap: 100
//     結果: 100
//
// 復習 問5、問6、問11、03章Q01問14、03章Q04問13

export type Named = { name: string };

export type Priced = { price: number };

export function totalOf() {}
