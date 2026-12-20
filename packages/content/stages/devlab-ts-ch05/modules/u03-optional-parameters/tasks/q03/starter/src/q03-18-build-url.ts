// 問18 path と、省略できる query。「/path?query」、query がなければ「/path」
//     例: buildUrl("/search", "q=ts") → "/search?q=ts"
// 引数と戻り値には型注釈を付けてください。
// 省略できる引数は ? で宣言し、関数の中で ?? や === undefined で省略を扱ってください。
//
// 追加する関数も同じファイルから export します。
// searchPath(path: string, word?: string, page?: number): string
// キーワードは前後の空白を取り、空でなければ q= に encodeURIComponent の結果を続けます。
// ページは指定されたら0でも page= に続けます。この順で & でつなぎ、buildUrl に渡します。
// 両方なければ ? は付けません。
// 例 searchPath("/p"," A B ",0) → "/p?q=A%20B&page=0"
// 関数は function で宣言し、上で指定された引数の書き方を守ります。
//
// 復習 問9、問12、問17、01章Q05問9、04章Q08問11

export function buildUrl() {}
