// 問19 姓と名を指定の区切りでつなぐ
// 関数を2つ、function で書く。どちらも export し、必須の引数と戻り値に型注釈を付ける。
//
// 1. nameWith
//   引数: { first, last }（{ first: string; last: string }）
//   引数: separator（string）※ 区切り。省略すると " "
//   戻り値: string
//     姓（last）、区切り、名（first）の順につないだ文字列
//   条件:
//     - 1つ目の引数は引数の位置で分割代入する
//     - 省略時の値は separator = " " のように引数に書き、型注釈は付けない
//   例: nameWith({ first: "太郎", last: "山田" }, "・") → "山田・太郎"
//
// 2. memberCard
//   引数: { first, last, separator, role }（{ first: string; last: string; separator?: string; role?: string }）※ separator は省略すると " "。role を省略すると役割の表示なし
//   戻り値: string
//     role が空でない文字列 → 氏名の先頭に役割を付けた "[係] 山空" の形
//     role が空文字 → "[] B A" の形
//     role を省略 → "B A" の形。氏名だけ
//   条件:
//     - 引数の位置で分割代入し、separator の省略時の値もそこに書く
//     - 姓と名の前後の空白を除き、nameWith でつなぐ
//   例: memberCard({ first: " 空 ", last: " 山 ", separator: "", role: "係" }) → "[係] 山空"
//   例: memberCard({ first: "A", last: "B", role: "" }) → "[] B A"
//
// 復習 問10、問11、問14、05章Q01問3、05章Q03問3、05章Q04問6

export function nameWith() {}
