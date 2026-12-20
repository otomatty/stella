// 問10 name と、省略できる age。{ name, age? } を返す。age を省略したら age を付けない
//     例: makeUser("山田") → { name: "山田" }
// 引数と戻り値には型注釈を付けてください。
// 省略できる引数は ? で宣言し、関数の中で ?? や === undefined で省略を扱ってください。
//
// 追加する関数も同じファイルから export します。
// addUser(users: { name: string; age?: number }[], name: string, age?: number): boolean
// 前後の空白を除いた名前が空なら何も足さず false。
// ほかは makeUser で作った人を末尾に足して true を返します。年齢が省略されたらプロパティは作りません。
// 例 addUser([]," ") → false
// 関数は function で宣言し、上で指定された引数の書き方を守ります。
//
// 復習 問3、問9、05章Q01問17、05章Q02問4

export function makeUser() {}
