// 問10 半角スペースをすべて "_" に置き換える
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. snakeSpaces
//   引数: text（string）
//   戻り値: string
//     半角スペースを1つずつ "_" に置き換えた文字列
//   条件: 全角スペースやタブなど、ほかの文字はそのまま残す
//   補足: replaceAll が使える
//   例: snakeSpaces("a b c") → "a_b_c"
//   例: snakeSpaces(" a  b") → "_a__b"
//
// 2. keyFromName
//   引数: name（string）
//   戻り値: string
//     名前を小文字にそろえ、半角スペースを "_" にした文字列
//     前後の空白を除いて名前が空になったら ""
//   条件:
//     - 名前の前後の空白を除く
//     - 半角スペースの置き換えには snakeSpaces を使う
//   例: keyFromName(" New  PAGE ") → "new__page"
//   例: keyFromName("   ") → ""
//
// 復習 問2、問9、01章Q02問6

export function snakeSpaces() {}
