// 問20 ログイン日の集計と未ログインの利用者一覧を作る
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `lastLoginText`
//
// `{ lastLoginAt: Date | null }` を受け取り、最終ログイン日を文字列にして返します。
//
// | `lastLoginAt` | 返す値 |
// | --- | --- |
// | 日時 | `"2026-12-01"` の形（`toISOString` の先頭10文字） |
// | `null` | `"未ログイン"` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 値がない場合は `?.` と `??` で扱う
//
// **例**
//
// ```ts
// lastLoginText({ lastLoginAt: null })
// → "未ログイン"
// ```
//
// ## 2. `loginSummary`
//
// 全員のログイン日を集計して返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// loginSummary(users: readonly { name: string; lastLoginAt: Date | null }[]): {
//   latest: string | null;
//   missing: string[];
// }
// ```
//
// | 返す値 | 入れるもの |
// | --- | --- |
// | `latest` | `lastLoginText` で作った日付のうち、最も新しいもの。全員が未ログインなら `null` |
// | `missing` | 未ログインの人の名前。前後の空白を取り、入力順に並べる |
//
// - `lastLoginAt` には、有効な日時か `null` が入ります。
// - 日付は UTC で数えます。
// - `"2026-12-01"` の形なら、文字列の大小で日付を比べられます。
//
// **例**
//
// ```ts
// loginSummary([
//   { name: " 海 ", lastLoginAt: null },
//   { name: "A", lastLoginAt: new Date("2026-01-01T01:00:00+09:00") },
//   { name: "B", lastLoginAt: new Date("2025-12-20T12:00:00+09:00") },
// ])
// → { latest: "2025-12-31", missing: ["海"] }
// ```
//
// 復習 問11、問15、問19、02章Q04問5、02章Q06問20、03章Q01問20、03章Q02問17

export function lastLoginText() {}
