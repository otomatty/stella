// 問15 "+"、"-"、"*"、"/" ならそのまま返す。それ以外は "演算子ではありません: <text>" の Error
//     例: parseOperator("*") → "*"
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// symbolOf(raw: unknown): "加" | "減" | "乗" | "除"
// 文字列でなければ TypeError。前後の空白を取って parseOperator に渡し、switch で分類します。
// default は引数型と戻り値が never の関数 assertNever で検査します。assertNever もこのファイルに書きます。
// 例 symbolOf(" * ") → "乗"
//
// 復習 問3、問7、問12、04章Q02問3、04章Q05問3、04章Q07問6

export function parseOperator() {}
