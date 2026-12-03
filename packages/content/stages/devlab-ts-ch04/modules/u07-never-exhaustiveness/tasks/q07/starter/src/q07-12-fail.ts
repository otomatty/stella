// 問12 message の Error を投げる関数。戻り値の型は never（決して値を返さない）
//
// 入力: message（文字列）
// 出力: 戻り値はなし。呼ぶと必ず message を持つ Error を投げる（戻り値の型は never）
// 例:
//   fail("だめ") → Error "だめ" を投げる
// 条件:
//   - 戻り値の型は never と明記する
//   - 引数 message に型注釈を付ける
//   - Error を投げる（throw new Error(...) の形）
export function fail() {}
