// 問12 name と、省略できる color。「<name>」、color があれば「<name:color>」
//     例: tagText("重要", "red") → "<重要:red>"
// 引数と戻り値には型注釈を付けてください。
// 省略できる引数は ? で宣言し、関数の中で ?? や === undefined で省略を扱ってください。
//
// 追加する関数も同じファイルから export します。
// tagLine(names: readonly string[], color?: string): string
// 各名前の前後の空白を取り、空の名前を除いて tagText でタグにします。
// タグを半角スペース1個でつないでください。色を省略した場合と、色に空文字を渡した場合を区別します。
// 例 tagLine([" 写真 ","","犬"],"青") → "<写真:青> <犬:青>"
// 関数は function で宣言し、上で指定された引数の書き方を守ります。
//
// 復習 問1、問3、問8、05章Q01問10

export function tagText() {}
