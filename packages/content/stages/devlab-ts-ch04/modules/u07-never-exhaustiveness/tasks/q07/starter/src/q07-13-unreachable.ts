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
//
// 追加する関数も同じファイルから export します。
// assertRatio(a: unknown, b: unknown): number
// 両方が数値で b が0以外なら a ÷ b を返します。前提を満たさないときは unreachable で処理を中断してください。
// 例　assertRatio(4,2) → 2
//
// 復習　問4、問11、問12、04章Q05問2、04章Q06問6

export function unreachable() {}
