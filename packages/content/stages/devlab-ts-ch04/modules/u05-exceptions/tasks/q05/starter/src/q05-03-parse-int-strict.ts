// 問3 整数を表す文字列を数値に変える
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// parseIntStrict
//   引数: text（string）
//   戻り値: number
//     正規表現に一致する → 変換した数値
//     それ以外 → "整数ではありません: <text>" の Error を投げる
//   条件:
//     - 正規表現 /^-?\d+$/ で確かめる
//     - <text> には元の text を入れる
//   補足: 例外は throw new Error("メッセージ") で投げる
//   例: parseIntStrict("01") → 1
//   例: parseIntStrict("1.0") → Error "整数ではありません: 1.0" を投げる
//
// 復習 問1、問2、03章Q01問15

export function parseIntStrict() {}
