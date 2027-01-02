// 問1 文字列をキーと値に分ける
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// parseKeyValue
//   引数: text（string）※ "key=value" の形
//   戻り値: [string, string]
//     "=" がない → "= がありません: <text>" の Error を投げる
//     "=" がある → [最初の "=" より前, 最初の "=" より後]
//   条件:
//     - slice で取り出す。値が空文字でも返す
//     - <text> には元の text を入れる
//   例: parseKeyValue("url=a=b") → ["url", "a=b"]
//   例: parseKeyValue("a=") → ["a", ""]

export function parseKeyValue() {}
