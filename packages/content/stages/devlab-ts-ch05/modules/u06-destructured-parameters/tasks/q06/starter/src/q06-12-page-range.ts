// 問12 { page, perPage } から { offset, limit } を返す。offset は (page - 1) × perPage。
// page を省略したら 1、perPage を省略したら 10
//     例: pageRange({ page: 3 }) → { offset: 20, limit: 10 }
// 引数と戻り値には型注釈を付けてください。
// オブジェクトは引数の位置で分割代入してください。
// 省略できるプロパティには型で ? を付け、分割代入でデフォルト値を指定してください。
//
// 追加する関数も同じファイルから export します。
// pageItems({items,page=1,perPage=10}: {items:readonly string[];page?:number;perPage?:number}): string[]
// pageRange の offset と limit で指定ページを切り出します。ページと件数は正の整数でなければ Error。
// 入力は変えません。
// 例　pageItems({items:["a","b","c"],page:2,perPage:2}) → ["c"]
// 関数は function で宣言し、上で指定された引数の書き方を守ります。
//
// 復習　問5、問10、問11、02章Q04問4、05章Q04問3

export function pageRange() {}
