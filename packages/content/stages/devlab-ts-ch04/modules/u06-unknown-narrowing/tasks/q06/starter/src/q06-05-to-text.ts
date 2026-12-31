// 問5 値を種類に応じた文字列で表す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// toText
//   引数: value（unknown）
//   戻り値: string
//     文字列 → value をそのまま返す（空文字も含む）
//     数値か真偽値 → 変換した文字列
//     null → "null"
//     undefined → "undefined"
//     それ以外 → "[object]"
//   条件: 数値と真偽値の変換には String を使う
//   例: toText(false) → "false"
//   例: toText([]) → "[object]"
//
// 復習 問3、問4、03章Q01問7

export function toText() {}
