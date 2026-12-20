// 問12 a と b が同じ日付なら true（時刻は無視する）
//     例: isSameDay(4月1日 9:00, 4月1日 23:00) → true
// 引数と戻り値に型注釈を付けます。
// ローカル時刻の年月日は getFullYear()、getMonth()、getDate() で取り出します。
// 引数の Date は変更しません。
//
// 追加する関数も同じファイルから export します。
// hoursOn(dates: readonly Date[], day: Date): number[]
// isSameDay が真の記録から時（0〜23）だけを集め、重複を除いて早い順に返します。
// 例 hoursOn([new Date(2026,3,1,12),new Date(2026,3,1,2),new Date(2026,3,1,2,59),new Date(2025,3,1,7)],
//   new Date(2026,3,1)) → [2,12]
//
// 復習 問8、問9、問11、09章Q01問11、09章Q02問5

export function isSameDay() {}
