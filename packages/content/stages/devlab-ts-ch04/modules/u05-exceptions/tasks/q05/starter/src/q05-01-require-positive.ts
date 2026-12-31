// 問1 正の数だけを受け付ける
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// requirePositive
//   引数: n（number）
//   戻り値: number
//     n が 0 より大きい → n をそのまま返す
//     それ以外（NaN も含む） → "正の数が必要です" の Error を投げる
//   補足: 例外は throw new Error("メッセージ") で投げる
//   例: requirePositive(0.01) → 0.01
//   例: requirePositive(0) → Error "正の数が必要です" を投げる

export function requirePositive() {}
