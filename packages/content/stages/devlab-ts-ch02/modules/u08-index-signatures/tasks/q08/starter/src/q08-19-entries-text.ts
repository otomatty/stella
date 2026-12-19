// 問19 「キー=値」を「, 」でつないだ文字列にする
//     例: entriesText({ a: 1, b: 2 }) → "a=1, b=2"
// 引数と戻り値には型注釈を付けます。
// キーが自由なオブジェクトの型は { [key: string]: number } の形で書きます。
// キーと値を順に見るには Object.entries を使います。
//
// 追加する関数も同じファイルから export します。
// selectedText(record: { [key: string]: number }, keys: readonly string[]): string
// 指定されたキーのうち存在するものだけを重複なく選び、entriesText で表示します。
// キーは英字のみで、指定された順です。0も省略せず、選べなければ「なし」です。
// 例　selectedText({a:0,b:3,c:1},["c","z","a","c"]) → "c=1, a=0"
//
// 復習　問9、問12、問14、01章Q05問13、02章Q05問14

export function entriesText() {}
