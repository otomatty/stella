// 問9 { first, middle?, last } をつなぐ
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// nameWithMiddle
//   引数: name（{ first: string; middle?: string; last: string }）
//   戻り値: string
//     middle が文字列 → first、middle、last をつないだ "John F Kennedy" の形
//     middle が undefined → first と last をつないだ "Taro Yamada" の形
//   条件:
//     - undefined と比較して調べる
//     - 各部分の間に半角スペースを1つ入れる
//     - middle が空の文字列でも、その前後に空白を入れる
//   例: nameWithMiddle({ first: "John", middle: "F", last: "Kennedy" }) → "John F Kennedy"
//   例: nameWithMiddle({ first: "A", middle: "", last: "B" }) → "A  B"
//
// 復習 問1、問3、02章Q01問12

export function nameWithMiddle() {}
