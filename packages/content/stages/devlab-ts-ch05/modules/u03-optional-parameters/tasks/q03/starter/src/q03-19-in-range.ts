// 問19 n と、省略できる min と max。min 以上 max 以下なら true。省略したら min は 0、max は 100
//     例: inRange(150) → false
// 引数と戻り値には型注釈を付けてください。
// 省略できる引数は ? で宣言し、関数の中で ?? や === undefined で省略を扱ってください。
//
// 追加する関数も同じファイルから export します。
// keepRange(target: number[], values: readonly number[], min?: number, max?: number): number
// inRange が true の値だけを入力順に target に追加し、追加数を返します。境界は省略された側だけ既定値を使います。
// 例　keepRange([],[-1,0,100,101]) → 2
// keepRange では、既定値を補った後の min が max を超える場合、target を変えず RangeError を投げます。
// 関数は function で宣言し、上で指定された引数の書き方を守ります。
//
// 復習　問5、問13、問17、05章Q01問16、05章Q02問17

export function inRange() {}
