// 問18 定数 WEEKEND を ["土", "日"] として as const で宣言して export し、
// isWeekendDay(day: string) を書く。WEEKEND のどれかなら true
//     例: isWeekendDay("日") → true
// 引数と戻り値に型注釈を付ける。
//
// 追加する関数も同じファイルから export します。
// weekSummary(days: readonly (string | null)[]): { weekend: number; work: number; unknown: number }
// 有効な曜日は月〜日の漢字1文字です。前後の空白を除き、isWeekendDay で土日を判定します。
// null、空欄、無効な文字は unknown に数えます。
// 例　weekSummary(["土"," 日 ","火",null,"木曜",""]) → {weekend:2,work:1,unknown:3}
//
// 復習　問7、問9、問15、03章Q02問6、03章Q03問12
// ここに WEEKEND と関数 isWeekendDay を書く
