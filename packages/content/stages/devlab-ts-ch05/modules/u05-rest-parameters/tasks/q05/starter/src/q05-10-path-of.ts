// 問10 空でない部品だけを「/」でつなぐ
//     例: pathOf("users", "", "42") → "users/42"
// 引数と戻り値には型注釈を付けてください。
// 個数が決まっていない引数は、...numbers: number[] のような残余引数で受け取ってください。
//
// 追加する関数も同じファイルから export します。
// assetPath(root: string, ...parts: string[]): string
// 各要素の前後の空白を取り、空になった部分を省き、pathOf にまとめて渡します。
// 結果の先頭には / を1つ付けます。各要素自体には / を含めません。
// 例 assetPath(" app "," ","file") → "/app/file"
// 関数は function で宣言し、上で指定された引数の書き方を守ります。
//
// 復習 問4、問6、05章Q01問17、05章Q03問18、05章Q04問8

export function pathOf() {}
