// 問17 型 Account（{ plan: "free" } か { plan: "paid"; until: string }）を定義して export し、
// accountText(account: Account) を書く。「無料」「有料（2026-12-31まで）」
//     例: accountText({ plan: "paid", until: "2026-12-31" }) → "有料（2026-12-31まで）"
// 引数と戻り値に型注釈を付ける。
// type と | を使い、判別可能なユニオン型を定義する。
//
// 追加する関数も同じファイルから export します。
// activeLabels(accounts: readonly Account[], today: string): string[]
// 無料と、有料のうち期限が今日以降のものだけを accountText で表示します。
// 日付はすべて YYYY-MM-DD の有効な日付で大小を文字列のまま比べられます。順序は維持します。
// 例　activeLabels([{plan:"paid",until:"2026-01-01"},{plan:"free"},{plan:"paid",until:"2026-02-01"}],
//   "2026-02-01") → ["無料","有料（2026-02-01まで）"]
//
// 復習　問9、問10、問16、03章Q02問8、03章Q03問20
// ここに型 Account と関数 accountText を書く
