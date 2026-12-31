// 問3 文字列を真偽値に変える
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// parseYesNo
//   引数: text（string）
//   戻り値: boolean
//     "true"、"yes"、"1" → true
//     "false"、"no"、"0" → false
//     それ以外 → "真偽値ではありません: <text>" の Error を投げる
//   条件:
//     - 英字の大文字・小文字は区別せず、空白は残して比べる
//     - <text> には元の text を入れる
//   例: parseYesNo("YeS") → true
//   例: parseYesNo(" 1") → Error "真偽値ではありません:  1" を投げる
//
// 復習 問1、問2、04章Q02問2

export function parseYesNo() {}
