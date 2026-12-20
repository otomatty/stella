// 問14 { pref, city, line } をつなぐ。line を省略したら付けない
//     例: addressText({ pref: "東京都", city: "渋谷区" }) → "東京都渋谷区"
// 引数と戻り値には型注釈を付けてください。
// オブジェクトは引数の位置で分割代入してください。
//
// 追加する関数も同じファイルから export します。
// mailLabel({ name, address }: { name: string; address: { pref: string; city: string; line?: string } },
//   honorific?: string): string
// 受取人と住所を引数で分割代入し、addressText の結果と宛名を改行1個でつなぎます。
// 宛名は前後の空白を取った名前に敬称を続けます。敬称の省略時は「様」、空文字なら敬称を付けません。
// 例 mailLabel({name:" 部長 ",address:{pref:"東京都",city:"北区"}}) → "東京都北区\n部長様"
// 関数は function で宣言し、上で指定された引数の書き方を守ります。
//
// 復習 問5、問10、問13、05章Q03問3

export function addressText() {}
