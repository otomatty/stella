// 問20 営業時間と予約の条件を組み合わせる
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. isOpen
//   引数: hour（number）※ 0〜23の時刻
//   引数: isHoliday（boolean）※ 休日なら true
//   戻り値: boolean
//     平日の9時以上18時未満 → true
//     休日の10時以上15時未満 → true
//     それ以外（閉店時刻ちょうどを含む） → false
//   例: isOpen(14, true) → true
//   例: isOpen(18, false) → false
//   （図は Web の問題ページにあります）
//
// 2. canBook
//   引数: name（string）※ 予約する人の名前
//   引数: day（number）※ 曜日の番号（整数）。0が日曜、6が土曜
//   引数: hour（number）※ 開始時刻の「時」（整数）
//   引数: minute（number）※ 開始時刻の「分」（整数）
//   引数: duration（number）※ 所要時間（分）
//   引数: closed（boolean）※ 臨時休業なら true
//   戻り値: boolean
//     下の条件をすべて満たす → true
//     それ以外 → false
//   条件:
//     - 名前に空白以外の文字があり、臨時休業でない
//     - 曜日（0〜6）、時（0〜23）、分（0〜59）がすべて範囲内の整数
//     - 所要時間が0分より長い
//     - 営業中に始まり、閉店時刻ちょうどかそれより前に終わる
//     - 土日を休日とし、開始時刻の確認に isOpen を使う
//     - canBook は function で宣言する
//     - 休日かどうかと終了時刻（0時からの分）は別々の const に入れる
//     - 2つの const はどちらも型注釈を書かず、型推論に任せる
//   例: canBook(" 田中 ", 6, 14, 30, 30, false) → true
//   例: canBook("田中", 0, 14, 30, 31, false) → false
//
// 復習 問8、問12、問18、01章Q01問20、01章Q03問19、01章Q04問15、01章Q05問17

export function isOpen() {}
