// 問14 shared/q05-modules.lib の型 Product を、型として re-export する（export type { … } from …）
//
// 入力: なし（shared/q05-modules.lib の型 Product を、型として再公開する問題）
// 出力: このファイルから import { type Product } で使える型 Product（{ name: string; price: number }）。
// shared/q05-modules.lib の Product と同じ型（作り直さない）
// 例:
//   import { type Product } from "./q05-14-product" で使える
// 条件:
//   - export type { … } from … の形で re-export する
//   - 型を自分で書き直さない
//
// 追加する関数も同じファイルから export します。
// lowestPrices(products: readonly Product[]): Map<string, number>
// Product を import type でも読み込み、名前別の最安値を初出順に返します。
// 負の価格があれば RangeError を投げます。
//
// 復習　問10、問12、問13、09章Q01問20、09章Q04問3
// ここに re-export を書く
