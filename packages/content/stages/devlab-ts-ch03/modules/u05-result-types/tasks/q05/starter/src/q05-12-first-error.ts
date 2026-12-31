// 問12 最初の失敗を探し、確認用のメッセージを作る
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Result 型は定義済み（ok で成功と失敗を見分ける）。
//
// 1. firstError
//   引数: results（readonly Result[]）
//   戻り値: string | undefined
//     ok が false の要素がある → 最初の失敗の error（空文字もそのまま）
//     失敗がない（空の配列も含む） → undefined
//   例: firstError([{ ok: false, error: "" }, { ok: false, error: "後" }]) → ""
//
// 2. firstIssue
//   引数: results（readonly Result[]）
//   戻り値: string
//     firstError の結果が undefined → "問題なし"
//     firstError の結果が空文字 → "原因不明"
//     それ以外 → "要確認 " に firstError の結果をつないだ文字列
//   例: firstIssue([{ ok: true, value: 2 }, { ok: false, error: "数値" }]) → "要確認 数値"
//
// 復習 問5、問10、問11、03章Q03問9

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function firstError() {}
