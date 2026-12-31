// 問17 利用プランを表示し、今日も使えるものを並べる
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Account
//   plan が "free" → ほかのプロパティなし
//   plan が "paid" → until（string）※ YYYY-MM-DD 形式の有効な期限日
//   条件: type と | で、plan で見分けられるユニオン型を書く
//
// 2. accountText
//   引数: account（Account）
//   戻り値: string
//     plan が "free" → "無料"
//     plan が "paid" → until を入れて "有料（2026-12-31まで）" の形
//   例: accountText({ plan: "paid", until: "2026-12-31" }) → "有料（2026-12-31まで）"
//
// 3. activeLabels
//   引数: accounts（readonly Account[]）
//   引数: today（string） ※ YYYY-MM-DD 形式の有効な日付
//   戻り値: string[]
//     今日も使えるプランを accountText で表示し、入力順に並べた配列
//     該当がなければ []
//   条件: 無料プランと、期限が今日以降の有料プランだけを選ぶ
//   補足: YYYY-MM-DD の日付は文字列の大小で比べられる
//   例:
//     accounts: [
//       { plan: "paid", until: "2026-01-01" },
//       { plan: "free" },
//       { plan: "paid", until: "2026-02-01" },
//     ]
//     today: "2026-02-01"
//     結果: ["無料", "有料（2026-02-01まで）"]
//
// 復習 問9、問10、問16、03章Q02問8、03章Q03問20

// ここから下に書く
