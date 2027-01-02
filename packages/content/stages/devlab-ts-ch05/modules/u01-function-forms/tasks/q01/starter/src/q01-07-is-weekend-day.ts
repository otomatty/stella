// 問7 曜日を調べて土日の料金を半額にする
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. isWeekendDay
//   引数: day（number）※ 曜日の番号。0 が日曜、6 が土曜
//   戻り値: boolean
//     day が 0 か 6 → true
//     それ以外 → false
//   条件: 関数宣言で書く
//   例: isWeekendDay(6) → true
//
// 2. travelPrice
//   引数: day（number）※ 曜日の番号
//   引数: base（number）※ 通常の料金（円）
//   戻り値: number
//     day が0〜6の整数でない → Error を投げる（メッセージは自由）
//     土日 → base の半額。1円未満は切り捨てる
//     平日 → base のまま
//   条件:
//     - 関数宣言で書く
//     - 曜日の番号を先に確かめ、isWeekendDay で土日を判定する
//   例: travelPrice(0, 101) → 50
//   例: travelPrice(7, 120) → Error を投げる
//
// 復習 問4、問5、01章Q06問5、04章Q01問8

export function isWeekendDay() {}
