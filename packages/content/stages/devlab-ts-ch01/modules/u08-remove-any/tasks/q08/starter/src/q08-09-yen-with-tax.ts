// 問9 税込金額を丸めて表示する
// 引数と戻り値の any を具体的な型に直し、処理の誤りも直す。
// function で宣言する。
//
// yenWithTax
//   引数: price（number）※ 税を足す前の価格
//   引数: rate（number）※ 税率。10%なら0.1、税がなければ0
//   戻り値: string
//     税込価格を整数に四捨五入して "円" を付けた文字列
//   条件: 桁区切りを入れない
//   例: yenWithTax(105, 0.1) → "116円"
//   例: yenWithTax(1999, 0) → "1999円"
//
// 復習 問1、問8、01章Q02問12、01章Q04問1

export function yenWithTax(price: any, rate: any): any {
  return price * (1 + rate).round() + "円";
}
