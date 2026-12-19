// 問13 { q, limit } を「q=…&limit=…」にする。limit を省略したら 10
//     例: queryText({ q: "ts" }) → "q=ts&limit=10"
// 引数と戻り値には型注釈を付けてください。
// オブジェクトは引数の位置で分割代入してください。
// 省略できるプロパティには型で ? を付け、分割代入でデフォルト値を指定してください。
//
// 追加する関数も同じファイルから export します。
// queryPage({q,page=1,limit=10}: { q:string;page?:number;limit?:number }): string
// キーワードの前後の空白を除き、encodeURIComponent で変換して queryText に渡します。
// 最後に offset（ページ番号から1を引いて limit を掛けた値）を続けます。
// 例　queryPage({q:" a b ",page:2,limit:5}) → "q=a%20b&limit=5&offset=5"
// 関数は function で宣言し、上で指定された引数の書き方を守ります。
//
// 復習　問5、問11、問12、05章Q03問18、05章Q04問10

export function queryText() {}
