// 問3 既定のロッカーを判定する比較を直す
// `isDefaultLocker(code)` の引数は 0 以上の整数か文字列です。
// 数値の `0` なら `true`、それ以外は `false` を返します。
// 条件: 値の比較には `===` を使います。`==` は使いません。
//
// 症状は、文字列の `"0"` も既定のロッカーと判定されることです。
// 期待する結果は `isDefaultLocker("0") → false` です。

export function isDefaultLocker(code) {
  return code == 0;
}
