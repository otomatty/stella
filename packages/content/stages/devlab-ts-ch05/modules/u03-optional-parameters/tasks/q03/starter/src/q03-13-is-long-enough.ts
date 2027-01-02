// 問13 指定の長さを満たす名前を選ぶ
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. isLongEnough
//   引数: text（string）
//   引数: min?（number）※ 最小の文字数。省略すると 8
//   戻り値: boolean
//     文字数が min 以上 → true
//     それ以外 → false
//   条件: 省略は ?? か === undefined で調べ、min に 0 を渡したら空文字も条件を満たす
//   例: isLongEnough("abcdefgh") → true
//   例: isLongEnough("", 0) → true
//
// 2. allowedNames
//   引数: names（readonly string[]）
//   引数: min?（number）※ 0以上の整数。省略すると 8
//   戻り値: string[]
//     指定の長さを満たす名前の配列。同じ名前は最初の1件だけを残す
//   条件:
//     - 名前の前後の空白を除いてから isLongEnough で確かめる
//     - 入力順に並べる。min が 0 なら空文字も残す
//   例: allowedNames([" ab ", "a", "ab", "xyz"], 2) → ["ab", "xyz"]
//
// 復習 問4、問6、問9、01章Q06問14、05章Q02問9

export function isLongEnough() {}
