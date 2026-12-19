// 問18 "GET" なら "取得"、"POST" なら "作成"、"DELETE" なら "削除" を返す
// 引数: method（"GET"、"POST"、"DELETE" のどれか。HTTP のメソッド）
// 出力: "GET" なら "取得"、"POST" なら "作成"、"DELETE" なら "削除"
// 例:
//   methodLabel("GET") → "取得"
//   methodLabel("POST") → "作成"
//   methodLabel("DELETE") → "削除"
// 条件: 引数も戻り値も、リテラル型を | でつないだ型注釈にする（引数は "GET" | "POST" | "DELETE"、
// 戻り値は "取得" | "作成" | "削除"）。string とは書かない。
//
// 追加する関数も同じファイルから export します。
// operation(method: "GET" | "POST" | "DELETE", path: string, admin: boolean): "取得" | "作成" | "削除"
//   | "拒否" | "宛先不正"
// 前後の空白を除いたパスが / で始まらなければ「宛先不正」です。削除だけは管理者以外に「拒否」を返します。
// それ以外は methodLabel を使います。
// 例　operation("GET"," /docs ",false) → "取得"
// 関数は function で宣言し、引数と戻り値に型注釈を付けてください。
//
// 復習　問7、問10、問14、01章Q05問9、01章Q06問12

export function methodLabel() {}
