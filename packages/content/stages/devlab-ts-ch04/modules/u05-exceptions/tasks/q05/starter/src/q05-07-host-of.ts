// 問7 URL のホスト名（new URL(text).hostname）を返す。URL として読めなければ空の文字列
//     例: hostOf("https://example.com/path") → "example.com"
// 引数と戻り値に型注釈を付けます。
// new URL(text) を try-catch で囲みます。
//
// 追加する関数も同じファイルから export します。
// hostList(inputs: readonly string[]): string[]
// hostOf で空でないホスト名を取り出し、初めて現れた順に1つずつ返します。URL を読めなくても次に進みます。
// 例　hostList(["https://EXAMPLE.COM/a","bad","https://example.com/b","https://example.org"]) →
//   ["example.com","example.org"]
//
// 復習　問5、問6、01章Q05問9、04章Q03問19

export function hostOf() {}
