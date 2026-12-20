// 問20 first と、省略できる last。「T」、last があれば「T.Y」
//     例: initialsOf("Taro", "Yamada") → "T.Y"
// 引数と戻り値には型注釈を付けてください。
// 省略できる引数は ? で宣言し、関数の中で ?? や === undefined で省略を扱ってください。
//
// 追加する関数も同じファイルから export します。
// issueBadge(issued: string[], first: string, last?: string, id?: number): string | undefined
// 名と姓は前後の空白を除きます。名が空なら未発行。姓が空なら省略して initialsOf を使い、
// 大文字にそろえます。番号は指定時だけ末尾にハイフンと3桁以上の0埋めで付けます。番号は0以上の整数です。
// 重複なら未発行。未発行なら配列を変えず undefined、発行時は配列に足してその文字列を返します。
// 例 issueBadge([],"Taro","Yamada",0) → "T.Y-000"
// 関数は function で宣言し、上で指定された引数の書き方を守ります。
//
// 復習 問7、問10、問13、05章Q01問3、05章Q02問9

export function initialsOf() {}
