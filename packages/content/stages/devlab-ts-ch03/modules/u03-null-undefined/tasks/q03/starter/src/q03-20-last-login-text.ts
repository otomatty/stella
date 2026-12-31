// 問20 最終ログイン日と未ログインの人をまとめる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. lastLoginText
//   引数: user（{ lastLoginAt: Date | null }）
//   戻り値: string
//     lastLoginAt が Date → UTC の日付（YYYY-MM-DD）
//     lastLoginAt が null → "未ログイン"
//   条件:
//     - toISOString の先頭10文字を使う
//     - ?. と ?? を使う
//   例: lastLoginText({ lastLoginAt: new Date("2026-12-01T09:00:00Z") }) → "2026-12-01"
//
// 2. loginSummary
//   引数: users（readonly { name: string; lastLoginAt: Date | null }[]）
//   戻り値: { latest: string | null; missing: string[] }
//     latest → 最も新しいログイン日。全員が未ログインか users が空なら null
//     missing → 未ログインの人の名前（前後の空白を除き、入力順）。いなければ []
//   条件: ログイン日は lastLoginText の結果を使う
//   補足: YYYY-MM-DD の日付は、文字列の大小で新しさを比べられる
//   例:
//     users: [
//       { name: " 海 ", lastLoginAt: null },
//       { name: "A", lastLoginAt: new Date("2026-01-01T01:00:00+09:00") },
//     ]
//     結果: { latest: "2025-12-31", missing: ["海"] }
//   （図は Web の問題ページにあります）
//
// 復習 問11、問15、問19、02章Q04問5、02章Q06問20、03章Q01問20、03章Q02問17

export function lastLoginText() {}
