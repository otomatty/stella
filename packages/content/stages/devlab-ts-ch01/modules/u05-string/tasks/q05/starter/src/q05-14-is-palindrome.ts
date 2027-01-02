// 問14 前から読んでも後ろから読んでも同じなら true を返す
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. isPalindrome
//   引数: text（string）
//   戻り値: boolean
//     前から読んでも後ろから読んでも同じ → true
//     それ以外 → false
//   条件:
//     - 日本語や 🍎 のような絵文字も1文字として比べる
//     - 逆順の文字列を組み立てる場合はテンプレートリテラルを使う
//   例: isPalindrome("level") → true
//   例: isPalindrome("あ🍎あ") → true
//   （図は Web の問題ページにあります）
//
// 2. isPhrasePalindrome
//   引数: text（string）
//   戻り値: boolean
//     整えた文字列が空 → false
//     それ以外 → 整えた文字列を isPalindrome で調べた結果
//   条件:
//     - 前後の空白を除き、小文字にそろえる
//     - 文字の間にある半角スペースをすべて除く
//   例: isPhrasePalindrome(" Never odd or even ") → true
//   例: isPhrasePalindrome("  ") → false
//
// 復習 問9、問10、問12、01章Q01問10、01章Q02問13

export function isPalindrome() {}
