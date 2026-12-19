// 問13 text と、省略できる min。文字数が min 以上なら true。省略したら 8
//     例: isLongEnough("abcdefgh") → true
// 引数と戻り値には型注釈を付けてください。
// 省略できる引数は ? で宣言し、関数の中で ?? や === undefined で省略を扱ってください。
//
// 追加する関数も同じファイルから export します。
// allowedNames(names: readonly string[], min?: number): string[]
// 前後の空白を除いて isLongEnough を使います。指定された長さを満たす名前から、
// 初めて現れたものだけを順に返します。min は0以上の整数で、省略時は8です。
// 例　allowedNames([" ab ","a","ab","xyz"],2) → ["ab","xyz"]
// 関数は function で宣言し、上で指定された引数の書き方を守ります。
//
// 復習　問4、問6、問9、01章Q06問14、05章Q02問9

export function isLongEnough() {}
