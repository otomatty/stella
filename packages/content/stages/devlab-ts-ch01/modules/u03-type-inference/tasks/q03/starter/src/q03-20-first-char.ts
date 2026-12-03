// 問20 text[0] で最初の文字を取り出して返す（戻り値は string | undefined に推論される。空の文字列では undefined になる）
// 引数: text（string。空でもよい）。引数には型注釈を付ける
// 出力: text の最初の 1 文字。text が空の文字列なら undefined。text[0] で取り出す
// 例:
//   firstChar("abc") → "a"
//   firstChar("") → undefined
// 条件: 戻り値の型は書かず、推論に任せる（推論された型が string | undefined になる）。
export function firstChar() {}
