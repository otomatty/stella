// 問15 演算子を読み取り、日本語の略称に変える
// 関数を2つと、このファイルの中だけで使う関数を1つ（export は不要）書く。
// すべての関数の引数と戻り値に型注釈を付ける。
//
// 1. parseOperator
//   引数: text（string）
//   戻り値: "+" | "-" | "*" | "/"
//     4つの演算子のいずれか → text をそのまま返す
//     それ以外 → "演算子ではありません: <text>" の Error を投げる
//   条件: <text> には元の text を入れる
//   例: parseOperator("%") → Error "演算子ではありません: %" を投げる
//
// 2. assertNever
//   引数: value（never）
//   戻り値: never
//     呼ばれたら → Error を投げる（メッセージは自由）
//   条件: export は不要。symbolOf の default で使う
//   例: assertNever("x" as never) → Error を投げる
//
// 3. symbolOf
//   引数: raw（unknown）
//   戻り値: "加" | "減" | "乗" | "除"
//     文字列以外 → TypeError を投げる（メッセージは自由）
//     演算子以外の文字列 → "演算子ではありません: <text>" の Error を投げる
//     "+" → "加"
//     "-" → "減"
//     "*" → "乗"
//     "/" → "除"
//   条件:
//     - 文字列の前後の空白を除いて parseOperator に渡す
//     - parseOperator の結果を switch で分け、default では assertNever に渡す
//   例: symbolOf(" * ") → "乗"
//   例: symbolOf(3) → TypeError を投げる
//
// 復習 問3、問7、問12、04章Q02問3、04章Q05問3、04章Q07問6

export function parseOperator() {}
