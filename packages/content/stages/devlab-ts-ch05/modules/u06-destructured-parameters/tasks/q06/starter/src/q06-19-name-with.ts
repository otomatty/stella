// 問19 { first, last } と、省略できる separator（デフォルト引数で " "）。「姓 + separator + 名」
//     例: nameWith({ first: "太郎", last: "山田" }, "・") → "山田・太郎"
// 引数と戻り値には型注釈を付けてください。
// オブジェクトは引数の位置で分割代入してください。
//
// 追加する関数も同じファイルから export します。
// memberCard({first,last,separator=" ",role}: {first:string;last:string;separator?:string;role?:string}): string
// 姓・名の前後の空白を除き、nameWith でつなぎます。役割があれば先頭に [役割] と空白を追加します。
// 役割の空文字と省略は区別します。
// 例 memberCard({first:" 空 ",last:" 山 ",separator:"",role:"係"}) → "[係] 山空"
// 関数は function で宣言し、上で指定された引数の書き方を守ります。
//
// 復習 問10、問11、問14、05章Q01問3、05章Q03問3、05章Q04問6

export function nameWith() {}
