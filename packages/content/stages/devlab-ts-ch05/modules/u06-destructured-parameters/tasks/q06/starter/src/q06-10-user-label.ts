// 問10 名前と年齢を表示用の文字列にする
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. userLabel
//   引数: { name, age }（{ name: string; age?: number }）※ age を省略すると "?" と表示
//   戻り値: string
//     名前と年齢を並べた "山田（30）" の形
//   条件:
//     - 引数の位置で分割代入する
//     - 年齢が 0 なら 0 と表示する
//   例: userLabel({ name: "山田" }) → "山田（?）"
//
// 2. initialLabel
//   引数: { first, last, age }（{ first: string; last: string; age?: number }）※ 名と姓は空でない英字。age を省略すると "?" と表示
//   戻り値: string
//     頭文字と年齢を並べた "A.S（0）" の形
//   条件:
//     - 引数の位置で分割代入する
//     - 名、姓の順で頭文字を大文字にし、"." でつなぐ
//     - つないだ名前と年齢を userLabel に渡す
//   例: initialLabel({ first: "aya", last: "sato", age: 0 }) → "A.S（0）"
//
// 復習 問3、問5、05章Q01問3、05章Q03問16

export function userLabel() {}
