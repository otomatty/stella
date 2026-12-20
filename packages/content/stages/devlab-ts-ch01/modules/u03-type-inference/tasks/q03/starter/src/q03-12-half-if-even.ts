// 問12 偶数なら半分にした数を、奇数なら undefined を返す（戻り値は number | undefined に推論される）
// 引数: n（number。整数）。引数には型注釈を付ける
// 出力: n が偶数なら半分にした数、奇数なら undefined
// 例:
//   halfIfEven(8) → 4
//   halfIfEven(7) → undefined
// 条件: 戻り値の型は書かず、推論に任せる（推論された型が number | undefined になる）。
// 関数内に変数を置くときも型注釈を省き、推論に任せます。
//
// 復習 問5、問7、01章Q02問8

export function halfIfEven() {}
