// 問11 文字列から整数を読み、2個組で売れる個数を求める
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. parseIntOrZero
//   引数: text（string）※ 空の文字列や、数字で始まらない文字列もある
//   戻り値: number
//     先頭から整数を読める → 読み取った整数
//     整数を読めない → 0
//   条件:
//     - Number.parseInt と Number.isNaN を使う
//     - 10進数として読む
//     - 先頭の空白は飛ばし、数字の前の + や - も読む
//     - 数字が続くところまで読み、小数点や文字の手前で止める
//   例: parseIntOrZero("42px") → 42
//   例: parseIntOrZero("abc") → 0
//
// 2. evenStock
//   引数: text（string）※ 在庫数を表す文字列
//   戻り値: number
//     2個組で売れる品物の個数
//   条件:
//     - 在庫数は parseIntOrZero で読み、0〜100個に収める
//     - 読み取れない在庫数や負の在庫数は0個として扱う
//     - 余った1個は売れる個数に含めない
//   例: evenStock("7個") → 6
//   例: evenStock("110") → 100
//   （図は Web の問題ページにあります）
//
// 復習 問6、問9、01章Q02問8

export function parseIntOrZero() {}
