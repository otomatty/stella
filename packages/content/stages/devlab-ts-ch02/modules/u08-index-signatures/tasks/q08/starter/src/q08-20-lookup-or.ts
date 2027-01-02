// 問20 注文と価格表を照合して明細と合計を作る
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. lookupOr
//   引数: record（{ [key: string]: string }）
//   引数: key（string）
//   引数: fallback（string）※ 見つからないときに使う値
//   戻り値: string
//     表に key の値がある → その値（空の文字列も含む）
//     表に key がないか、値が undefined → fallback
//   条件: toString・constructor・__proto__ も、表に登録したときだけ使う
//   補足:
//     - 表に登録されているかは Object.hasOwn で調べられる
//     - キーがない場合の値は ?? で補える
//   例: lookupOr({ ja: "こんにちは" }, "en", "?") → "?"
//   例: lookupOr({ a: "" }, "a", "?") → ""
//   例: lookupOr({}, "constructor", "?") → "?"
//
// 2. invoiceRows
//   引数: prices（{ [sku: string]: number }）※ 商品コードごとの単価
//   引数: names（{ [sku: string]: string }）※ 商品コードごとの表示名
//   引数: orders（readonly { sku: string; count?: number }[]）※ sku が商品コード、count が数量
//   戻り値: { rows: [string, number][]; total: number }
//     rows → [表示名, 単価 × 数量] を入力順に並べた配列。注文が空なら []
//     total → 各行の小計の合計。注文が空なら0
//   条件:
//     - 価格表に単価が登録されていない商品があれば Error を投げる（メッセージは自由）
//     - 0円の単価も使う
//     - count が undefined なら1、0なら0として計算する
//     - 配送先や社内メモなどがあっても、使うのは商品コードと数量だけ
//     - 注文の要素の型には sku と count だけを書く
//     - 元の注文の配列と各行は変えない
//     - 表示名は lookupOr で調べ、登録がないときは商品コードを使う
//   例:
//     prices: { a: 100, b: 0 }
//     names: { a: "米" }
//     orders: [{ sku: "a", count: 2 }, { sku: "b" }, { sku: "a" }]
//     結果: { rows: [["米", 200], ["b", 0], ["米", 100]], total: 300 }
//   例: invoiceRows({ a: 90 }, { a: "" }, [{ sku: "a", count: 0 }]) → { rows: [["", 0]], total: 0 }
//   （図は Web の問題ページにあります）
//
// 復習 問12、問16、問17、02章Q01問9、02章Q02問6、02章Q04問1、02章Q06問17、02章Q07問18

export function lookupOr() {}
