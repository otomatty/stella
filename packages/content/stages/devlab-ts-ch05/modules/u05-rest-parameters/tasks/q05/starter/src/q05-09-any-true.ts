// 問9 条件が1つでも成立したら警告を足す
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. anyTrue
//   引数: ...flags（boolean[]）※ 個数は自由
//   戻り値: boolean
//     1つでも true がある → true
//     すべて false、または引数が1つもない → false
//   例: anyTrue(false, true) → true
//
// 2. warnIfAny
//   引数: lines（string[]）※ 警告を書き足す配列
//   引数: text（string）※ 足す警告
//   引数: ...flags（boolean[]）※ 警告の条件。個数は自由
//   戻り値: void
//     1つでも条件が成立する → lines の末尾に text を1回だけ足す
//     どの条件も成立しない、または条件が0件 → lines をそのままにする
//   条件: 条件の成立を anyTrue で確かめる
//   例:
//     const lines = ["前"];
//     warnIfAny(lines, "注意", true, true, false);
//     lines → ["前", "注意"]
//
// 復習 問5、問8、01章Q06問9、05章Q02問1

export function anyTrue() {}
