// 問7 商品を作り、値引きした商品を作る
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Named 型と Priced 型は定義済み。
//
// 1. makeItem
//   引数: name（string）
//   引数: price（number） ※ 価格
//   戻り値: Named & Priced
//     name → 渡された商品名
//     price → 渡された価格（0もそのまま）
//   条件:
//     - function で宣言する
//     - 戻り値の型に Named & Priced と書く
//   例: makeItem("水", 0) → { name: "水", price: 0 }
//
// 2. saleItem
//   引数: item（Named & Priced） ※ 元の商品。価格は0以上の整数
//   引数: off（number） ※ 値引き額。0以上の整数
//   戻り値: Named & Priced
//     name → item の名前
//     price → 元の価格から off を引いた額。下限は0円
//   条件: makeItem で商品を作り、元の商品は変更しない
//   例: saleItem({ name: "茶", price: 100 }, 30) → { name: "茶", price: 70 }
//   例: saleItem({ name: "本", price: 500 }, 600) → { name: "本", price: 0 }
//
// 復習 問2、問6、02章Q01問8

export type Named = { name: string };

export type Priced = { price: number };

export function makeItem() {}
