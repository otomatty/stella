// 問9 税込金額を丸めて表示する
// 数値の価格と税率（10%なら0.1）から税込価格を四捨五入し、円を付けて返します。桁区切りは入れません。
// 例 yenWithTax(105,0.1) → "116円"
// any を具体的な型に直し、処理の誤りも修正してください。
// 関数は function で宣言し、引数と戻り値に型注釈を付けてください。
//
// 復習 問1、問8、01章Q02問12、01章Q04問1

export function yenWithTax(price: any, rate: any): any {
  return price * (1 + rate).round() + "円";
}
