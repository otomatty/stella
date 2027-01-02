// 問17 年月日を表示用の文字列にする
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. ymd
//   引数: { year, month, day }（{ year: number; month: number; day: number }）
//   戻り値: string
//     年、月、日を "-" でつないだ "2026-12-04" の形
//   条件:
//     - 引数の位置で分割代入する
//     - 月と日が1桁なら先頭に 0 を足す
//   例: ymd({ year: 2026, month: 12, day: 4 }) → "2026-12-04"
//
// 2. calendarText
//   引数: { year, month, day }（{ year: number; month?: number; day?: number }）※ year は正の整数。month と day は省略すると 1
//   戻り値: string
//     月が1〜12の整数でないか、日がその月に存在する整数でない → Error を投げる（メッセージは自由）
//     それ以外 → "2000-02-29" の形の日付
//   条件:
//     - 引数の位置で分割代入し、省略時の値もそこに書く
//     - 日付の表示には ymd を使う
//   補足: うるう年は400の倍数か、4の倍数で100の倍数でない年。うるう年の2月は29日まで
//   例: calendarText({ year: 2000, month: 2, day: 29 }) → "2000-02-29"
//   例: calendarText({ year: 1900, month: 2, day: 29 }) → Error を投げる
//
// 復習 問5、問12、問14、04章Q08問5、05章Q04問14

export function ymd() {}
