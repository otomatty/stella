// 問18 定数 WEEKEND を ["土", "日"] として as const で宣言して export し、isWeekendDay を書く
//
// 関数を2つ作り、どちらも同じファイルから `export` します。
//
// ## 1. `isWeekendDay`
//
// 受け取った曜日が土日かを返します。
//
// ```ts
// isWeekendDay(day: string)
// ```
//
// | `day` | 返す値 |
// | --- | --- |
// | `WEEKEND` のどちらかと一致する | `true` |
// | それ以外 | `false` |
//
// **条件**
//
// - 定数 `WEEKEND` の宣言に `as const` を付け、`export` する
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// isWeekendDay("日")
// → true
// ```
//
// ## 2. `weekSummary`
//
// 曜日の一覧から、土日・平日・不明の件数を返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// weekSummary(days: readonly (string | null)[]): {
//   weekend: number;
//   work: number;
//   unknown: number;
// }
// ```
//
// | 入力（文字列は前後の空白を除いたあと） | 件数を足す先 |
// | --- | --- |
// | `isWeekendDay` が `true` | 土日（`weekend`） |
// | 月〜金の漢字1文字 | 平日（`work`） |
// | `null`、空欄、月〜日の漢字1文字に当てはまらない文字列 | 不明（`unknown`） |
//
// **例**
//
// ```ts
// weekSummary(["土", " 日 ", "火", null, "木曜", ""])
// → { weekend: 2, work: 1, unknown: 3 }
// ```
//
// 復習 問7、問9、問15、03章Q02問6、03章Q03問12

// ここに WEEKEND と関数 isWeekendDay を書く
