// 問13 text の文字数が length より多ければ true を返す
// 引数: text（string）、length（number。文字数の基準）
// 出力: text の文字数が length より多ければ true、同じか少なければ false（boolean）
// 例:
//   isLongerThan("hello", 3) → true
//   isLongerThan("hi", 2) → false（同じ長さは「より多い」に当たらない）
// 条件: 引数にも戻り値にも型注釈を付ける。引数の型は (string, number)、戻り値の型は boolean になる。
//
// 追加する関数も同じファイルから export します。
// fitsLabel(text: string, min: number, max: number): boolean
// 0以上の整数 min、max を受け取ります。文字数が min 以上 max 以下なら true を返します。
// 上限の判定は isLongerThan を使います。
// 例 fitsLabel("abc",2,3) → true
// 関数は function で宣言し、引数と戻り値に型注釈を付けてください。
//
// 復習 問3、問4、問10、01章Q01問14

export function isLongerThan() {}
