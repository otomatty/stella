// 問18 曜日を土日・平日・不明に分けて数える
// 定数を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 定数 WEEKEND
//   値: ["土", "日"]
//   型: readonly ["土", "日"]
//   条件: 宣言に as const を付ける
//
// 2. isWeekendDay
//   引数: day（string）
//   戻り値: boolean
//     day が WEEKEND のどちらかと一致する → true
//     それ以外 → false
//   例: isWeekendDay("日") → true
//
// 3. weekSummary
//   引数: days（readonly (string | null)[]）
//   戻り値: { weekend: number; work: number; unknown: number }
//     weekend → 土日の件数
//     work → 平日の件数
//     unknown → null、空文字、有効な曜日に当てはまらない文字列の件数
//     配列が空なら、どの件数も0
//   条件:
//     - 文字列の前後の空白を除いてから曜日を判定する
//     - 有効な曜日は「月、火、水、木、金、土、日」のどれか1文字
//     - 土日の判定には isWeekendDay を使う
//   例: weekSummary(["土", " 日 ", "火", null, "木曜", ""]) → { weekend: 2, work: 1, unknown: 3 }
//   例: weekSummary(["月火", "☀"]) → { weekend: 0, work: 0, unknown: 2 }
//   （図は Web の問題ページにあります）
//
// 復習 問7、問9、問15、03章Q02問6、03章Q03問12

// ここから下に書く
