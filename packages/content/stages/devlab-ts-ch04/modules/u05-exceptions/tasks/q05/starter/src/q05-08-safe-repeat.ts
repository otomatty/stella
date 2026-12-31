// 問8 指定の回数だけ文字列を繰り返す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. safeRepeat
//   引数: text（string）
//   引数: times（number）※ 繰り返す回数
//   戻り値: string
//     繰り返せる → text を繰り返した文字列
//     負の回数や Infinity などで例外が出る → ""
//   条件: text.repeat(times) を try-catch で囲む
//   例: safeRepeat("ab", -1) → ""
//
// 2. repeatLines
//   引数: text（string）
//   引数: counts（readonly number[]）※ 繰り返す回数の配列。各回数は整数
//   戻り値: string[]
//     各回数の結果を入力順に1件ずつ並べた配列。counts が空なら []
//   条件:
//     - 各回数を safeRepeat に渡す
//     - 結果が空文字ならその位置に "空" を入れる
//     - 負の回数で失敗しても後ろの行まで処理する
//   例: repeatLines("ab", [2, -1, 0, 1]) → ["abab", "空", "空", "ab"]
//
// 復習 問1、問5、01章Q02問4

export function safeRepeat() {}
