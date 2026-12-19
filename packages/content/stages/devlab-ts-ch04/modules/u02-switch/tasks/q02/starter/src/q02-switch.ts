// 問題
// 次の3つの関数を、switch 文を使って書いてください。引数と戻り値には型注釈を付けること。
//
// 1. daysInMonth(year, month)
//    その月の日数を返す。2月はうるう年なら 29、そうでなければ 28。
//    うるう年: 4で割り切れる年。ただし100で割り切れる年は除く。ただし400で割り切れる年は含む。
//    month が 1〜12 でなければ Error を投げる。
//    ヒント: case 4: case 6: のように case を並べると、同じ処理にまとめられる
//
// 2. weekdayName(day)
//    曜日の番号（0 が日曜、6 が土曜）を "日"〜"土" にする。0〜6 でなければ Error を投げる
//
// 3. calculate(a, operator, b)
//    operator は "+"、"-"、"*"、"/" のどれか。計算した結果を返す。"/" で b が 0 なら Error を投げる
//
// switch のすべての case で return するか、break を書くこと（書き忘れると次の case に進んでしまう）
// daysInMonth と weekdayName では、どの case にも当てはまらない値は default で扱います。
//
// 追加する関数も同じファイルから export します。
// dailyBudget(year: number, month: number, firstDay: number, total: number): string
// daysInMonth の日数と月初の曜日番号（0が日曜、6が土曜）から最後の曜日を求めます。
// weekdayName で最終日の曜日を表示し、calculate で総額を日数で割って1円未満を切り捨てます。
// 月や曜日番号が不正なら Error。
// 例　dailyBudget(2024,2,4,2901) → "29日（木）まで・1日100円"
// daysInMonth、weekdayName、calculate は function で宣言し、引数を switch で2つ以上の case に分けてください。
//
// 復習　問3、問12、問13、01章Q06問5、04章Q01問15

export function daysInMonth() {}

export function weekdayName() {}

export function calculate() {}
