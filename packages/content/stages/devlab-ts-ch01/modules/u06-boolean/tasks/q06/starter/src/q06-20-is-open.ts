// 問20 店が開いていれば true。平日は9時以上18時未満、休日は10時以上15時未満に開いている
// 引数: hour（number。0〜23 の時刻）、isHoliday（boolean。休日なら true）
// 出力: 店が開いていれば true、閉まっていれば false（boolean）。平日は 9 時以上 18 時未満、
// 休日は 10 時以上 15 時未満に開いている
// 例:
//   isOpen(9, false) → true
//   isOpen(18, false) → false（18 時ちょうどは閉まっている）
//   isOpen(9, true) → false
//   isOpen(14, true) → true
// 条件: 引数にも戻り値にも型注釈を付ける。引数の型は (number, boolean)、戻り値の型は boolean になる。
//
// 追加する関数も同じファイルから export します。
// canBook(name: string, day: number, hour: number, minute: number, duration: number, closed: boolean): boolean
// 整数の曜日（0〜6）・時（0〜23）・分（0〜59）で予約します。空白だけの名前、臨時休業、範囲外、
// 所要時間が0分以下なら false。土日を休日とし、isOpen で開始時刻を確かめ、
// 終了が閉店時刻ちょうどまでなら true です。
// 例 canBook(" 田中 ",6,14,30,30,false) → true
//
// canBook は function で宣言します。休日かどうかと終了時刻（分）は別々の const に入れ、
// どちらも型注釈を書かずに推論に任せます。
//
// 復習 問8、問12、問18、01章Q01問20、01章Q03問19、01章Q04問15、01章Q05問17

export function isOpen() {}
