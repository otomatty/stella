// 問11 文字列の先頭の整数を取り出す。取り出せなければ 0 を返す（Number.parseInt と Number.isNaN）
// 引数: text（string。数字で始まる文字列、または数字で始まらない文字列）
// 出力: 先頭から読み取れる整数（number）。10 進数として読む。数として読み取れないときは 0 を返す。
// Number.parseInt と Number.isNaN を使う
// 例:
//   parseIntOrZero("42px") → 42
//   parseIntOrZero("abc") → 0
//   parseIntOrZero("-7") → -7
// 条件: 引数にも戻り値にも型注釈を付ける。引数の型は (string)、戻り値の型は number になる。
//
// 追加する関数も同じファイルから export します。
// evenStock(text: string): number
// 在庫を parseIntOrZero で読みます。0〜100個に収めてから、2個組で売れる個数を返します。端数の1個は売れません。
// 例　evenStock("7個") → 6
//
// 復習　問6、問9、01章Q02問8

export function parseIntOrZero() {}
