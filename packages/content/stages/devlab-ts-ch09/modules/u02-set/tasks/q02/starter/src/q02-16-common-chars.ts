// 問16 a と b の両方に出てくる文字を、a の順に重複なくつないだ文字列を返す
//     例: commonChars("banana", "cabin") → "ban"
// 引数と戻り値に型注釈を付けます。
// 重複や要素の有無を調べるために Set を使います。
// Set の要素をスプレッド構文で配列にします。
// 要素が Set にあるかは has() で調べます。
//
// 追加する関数も同じファイルから export します。
// sharedCounts(a: string, b: string): Map<string, number>
// commonChars で両方に現れる文字を選び、2つの文字列を通算した出現回数を a での初出順に記録します。
// 文字は for-of の単位で扱います。
// commonChars は function で宣言し、関数内で Set の has を呼びます。
//
// 復習 問5、問11、問14、09章Q01問11

export function commonChars() {}
