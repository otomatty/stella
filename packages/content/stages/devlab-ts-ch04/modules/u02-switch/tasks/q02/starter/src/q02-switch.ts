// 問題
// 関数を4つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. daysInMonth
//   引数: year（number）※ 年
//   引数: month（number）※ 月の番号
//   戻り値: number
//     4、6、9、11月 → 30
//     2月でうるう年 → 29
//     2月でうるう年以外 → 28
//     1、3、5、7、8、10、12月 → 31
//     それ以外 → Error を投げる（メッセージは自由）
//   条件:
//     - function で宣言する
//     - 引数 month を switch で2つ以上の case に分ける
//     - 同じ処理になる case は続けて並べる
//     - 各 case の処理を return か break で終える
//     - どの case にも当てはまらない値は default で扱う
//   補足: うるう年は4で割り切れる年。100で割り切れる年は除き、400で割り切れる年は含む
//   例: daysInMonth(1900, 2) → 28
//   例: daysInMonth(2026, 13) → Error を投げる
//
// 2. weekdayName
//   引数: day（number）※ 曜日の番号
//   戻り値: string
//     0 → "日"
//     1 → "月"
//     2 → "火"
//     3 → "水"
//     4 → "木"
//     5 → "金"
//     6 → "土"
//     それ以外 → Error を投げる（メッセージは自由）
//   条件:
//     - function で宣言する
//     - 引数を switch で2つ以上の case に分ける
//     - 各 case の処理を return か break で終える
//     - どの case にも当てはまらない値は default で扱う
//   例: weekdayName(3) → "水"
//   例: weekdayName(7) → Error を投げる
//
// 3. calculate
//   引数: a（number）
//   引数: operator（"+" | "-" | "*" | "/"）※ 演算子
//   引数: b（number）
//   戻り値: number
//     "+" → a に b を足した値
//     "-" → a から b を引いた値
//     "*" → a に b を掛けた値
//     "/" で b が 0 → Error を投げる（メッセージは自由）
//     "/" で b が 0 以外 → a を b で割った値
//   条件:
//     - function で宣言する
//     - 引数 operator を switch で2つ以上の case に分ける
//     - 各 case の処理を return か break で終える
//   例: calculate(3, "/", 4) → 0.75
//   例: calculate(1, "/", 0) → Error を投げる
//
// 4. dailyBudget
//   引数: year（number）※ 年
//   引数: month（number）※ 月の番号
//   引数: firstDay（number）※ 月初の曜日番号。0から日、月、火、水、木、金、土の順
//   引数: total（number）※ その月の予算の総額（円）
//   戻り値: string
//     月か月初の曜日番号が不正 → Error を投げる（メッセージは自由）
//     それ以外 → "29日（木）まで・1日100円" の形
//   条件:
//     - daysInMonth の日数と月初の曜日番号から最終日の曜日番号を求める
//     - 月初の曜日番号は 0〜6 の整数。最終日の曜日名には weekdayName を使う
//     - calculate で総額を日数で割り、1円未満を切り捨てる
//   例: dailyBudget(2024, 2, 4, 2901) → "29日（木）まで・1日100円"
//   例: dailyBudget(2026, 3, 7, 30) → Error を投げる
//
// 復習 問3、問12、問13、01章Q06問5、04章Q01問15

export function daysInMonth() {}

export function weekdayName() {}

export function calculate() {}
