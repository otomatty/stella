// 問10 賛成か反対かを文字列で返す
// 関数を2つ書く。どちらも function で宣言し、export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. answerOf
//   引数: flag（boolean）
//   戻り値: "yes" | "no"
//     flag が true → "yes"
//     flag が false → "no"
//   条件: 戻り値の型はリテラル型を | でつなぐ。string とは書かない
//   例: answerOf(true) → "yes"
//   例: answerOf(false) → "no"
//
// 2. approve
//   引数: yes（boolean）※ 賛成が選ばれたら true
//   引数: no（boolean）※ 反対が選ばれたら true
//   戻り値: "yes" | "no" | "invalid"
//     賛成だけが選ばれた → "yes"
//     反対だけが選ばれた → "no"
//     両方選ばれたか、どちらも選ばれていない → "invalid"
//   条件: 片方だけが選ばれた場合は answerOf の結果を返す
//   例: approve(true, false) → "yes"
//   例: approve(false, false) → "invalid"
//
// 復習 問1、問7、01章Q06問10

export function answerOf() {}
