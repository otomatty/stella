// 問20 text[0] で最初の文字を取り出して返す（戻り値は string | undefined に推論される。
// 空の文字列では undefined になる）
// 引数: text（string。空でもよい）。引数には型注釈を付ける
// 出力: text の最初の 1 文字。text が空の文字列なら undefined。text[0] で取り出す
// 例:
//   firstChar("abc") → "a"
//   firstChar("") → undefined
// 条件: 戻り値の型は書かず、推論に任せる（推論された型が string | undefined になる）。
//
// 追加する関数も同じファイルから export します。
// passBadge(name: string, score: number)
// firstChar の結果が undefined、または点数が0〜100の範囲外なら undefined。それ以外は頭文字を大文字にし、
// 60点以上は合格、それ未満は不合格とします。戻り値の型は推論に任せます。
// 例 passBadge("sora",60) → "S（60点・合格）"
// 関数内に変数を置くときも型注釈を省き、推論に任せます。
// passBadge では firstChar の結果を const で受け取ります。
//
// 復習 問11、問12、問16、問19、01章Q01問3、01章Q02問10

export function firstChar() {}
