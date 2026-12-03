// 問13 "ここには来ないはずです" の Error を投げる関数。引数はなし、戻り値の型は never
//
// 入力: なし（引数を取らない）
// 出力: 戻り値はなし。呼ぶと必ず Error "ここには来ないはずです" を投げる（戻り値の型は never）
// 例:
//   unreachable() → Error "ここには来ないはずです" を投げる
// 条件:
//   - 戻り値の型は never と明記する
//   - 引数は取らない
//   - Error を投げる（throw new Error(...) の形）
export function unreachable() {}
