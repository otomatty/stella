// 問18 宛先と権限を確かめて操作名を返す
// 関数を2つ書く。どちらも function で宣言し、export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. methodLabel
//   引数: method（"GET" | "POST" | "DELETE"）※ HTTP のメソッド
//   戻り値: "取得" | "作成" | "削除"
//     method が "GET" → "取得"
//     method が "POST" → "作成"
//     method が "DELETE" → "削除"
//   条件: 引数と戻り値の型はリテラル型を | でつなぐ。string とは書かない
//   例: methodLabel("GET") → "取得"
//
// 2. operation
//   引数: method（"GET" | "POST" | "DELETE"）※ HTTP のメソッド
//   引数: path（string）※ 宛先のパス
//   引数: admin（boolean）※ 管理者なら true
//   戻り値: "取得" | "作成" | "削除" | "拒否" | "宛先不正"
//     前後の空白を除いたパスが "/" で始まらない → "宛先不正"
//     パスが正しく、method が "DELETE" で管理者以外 → "拒否"
//     パスが正しく、操作を拒否する場合に当てはまらない → methodLabel の結果
//   条件: パスが "/" だけでも正しい宛先として扱う
//   例: operation("GET", " /docs ", false) → "取得"
//   例: operation("DELETE", " ", false) → "宛先不正"
//
// 復習 問7、問10、問14、01章Q05問9、01章Q06問12

export function methodLabel() {}
