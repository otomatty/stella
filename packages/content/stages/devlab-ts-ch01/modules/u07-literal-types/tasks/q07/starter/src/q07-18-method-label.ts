// 問18 "GET" なら "取得"、"POST" なら "作成"、"DELETE" なら "削除" を返す
// 引数: method（"GET"、"POST"、"DELETE" のどれか。HTTP のメソッド）
// 出力: "GET" なら "取得"、"POST" なら "作成"、"DELETE" なら "削除"
// 例:
//   methodLabel("GET") → "取得"
//   methodLabel("POST") → "作成"
//   methodLabel("DELETE") → "削除"
// 条件: 引数も戻り値も、リテラル型を | でつないだ型注釈にする（引数は "GET" | "POST" | "DELETE"、戻り値は "取得" | "作成" | "削除"）。string とは書かない。
export function methodLabel() {}
