// 問16 value が min 以上 max 以下なら true を返す
// 引数: value、min、max（すべて number）
// 出力: value が min 以上 max 以下なら true、それ以外は false（boolean）。min と max ちょうども範囲に入る
// 例:
//   isBetween(5, 1, 10) → true
//   isBetween(10, 1, 10) → true
//   isBetween(11, 1, 10) → false
// 条件: 引数にも戻り値にも型注釈を付ける。引数の型は (number, number, number)、戻り値の型は boolean になる。
//
// 追加する関数も同じファイルから export します。
// overlaps(start: number, end: number, hour: number): boolean
// 3つの値が0〜23の整数であるとします。開始から終了まで（両端を含む）に指定時刻が入るかを判定します。
// 日をまたぐ場合は開始以降か終了以前なら true。同じ日なら isBetween を使います。
// 例　overlaps(9,17,9) → true
// 関数は function で宣言し、引数と戻り値に型注釈を付けてください。
//
// 復習　問3、問13、01章Q01問14

export function isBetween() {}
