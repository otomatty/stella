// 問11 題名に優先度を付ける
// 関数を2つ書く。どちらも function で宣言し、export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. priorityLabel
//   引数: level（1 | 2 | 3）※ 優先度
//   戻り値: "高" | "中" | "低"
//     level が1 → "高"
//     level が2 → "中"
//     level が3 → "低"
//   条件:
//     - 引数と戻り値の型はリテラル型を | でつなぐ
//     - 引数の型に number、戻り値の型に string とは書かない
//   例: priorityLabel(1) → "高"
//   例: priorityLabel(3) → "低"
//
// 2. priorityTitle
//   引数: level（1 | 2 | 3）※ 優先度
//   引数: title（string）※ 題名
//   戻り値: string
//     "【高】会議" の形
//   条件:
//     - 題名は前後の空白を除き、空の文字列なら "無題" にする
//     - 題名の前に priorityLabel の結果を【 】で囲んで付ける
//   例: priorityTitle(1, " 会議 ") → "【高】会議"
//   例: priorityTitle(3, " ") → "【低】無題"
//
// 復習 問5、問8、01章Q05問9

export function priorityLabel() {}
