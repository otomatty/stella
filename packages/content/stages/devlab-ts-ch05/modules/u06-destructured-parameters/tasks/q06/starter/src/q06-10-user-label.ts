// 問10 { name, age } を「山田（30）」にする。age を省略したら「山田（?）」
//     例: userLabel({ name: "山田" }) → "山田（?）"
// 引数と戻り値には型注釈を付けてください。
// オブジェクトは引数の位置で分割代入してください。
//
// 追加する関数も同じファイルから export します。
// initialLabel({first,last,age}: {first:string; last:string; age?:number}): string
// 名と姓の頭文字を大文字にしてドットでつなぎ、userLabel に渡します。年齢省略時は ? です。
// 名と姓は空でない英字です。
// 例 initialLabel({first:"aya",last:"sato",age:0}) → "A.S（0）"
// 関数は function で宣言し、上で指定された引数の書き方を守ります。
//
// 復習 問3、問5、05章Q01問3、05章Q03問16

export function userLabel() {}
