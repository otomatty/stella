// 問11 文字列の先頭の整数を取り出す。取り出せなければ 0 を返す（Number.parseInt と Number.isNaN）
// 引数: text（string。数字で始まる文字列、または数字で始まらない文字列）
// 出力: 先頭から読み取れる整数（number）。10 進数として読む。数として読み取れないときは 0 を返す。Number.parseInt と Number.isNaN を使う
// 例:
//   parseIntOrZero("42px") → 42
//   parseIntOrZero("abc") → 0
//   parseIntOrZero("-7") → -7
// 条件: 引数にも戻り値にも型注釈を付ける。引数の型は (string)、戻り値の型は number になる。
export function parseIntOrZero() {}
