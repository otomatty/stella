// 問17 前から見て、2回目に出てきた最初の要素を返す。なければ undefined
//     例: firstRepeated(["a", "b", "c", "b", "a"]) → "b"
// 引数と戻り値に型注釈を付けます。
// 重複や要素の有無を調べるために Set を使います。
// 引数の配列は変更しません。
//
// 追加する関数も同じファイルから export します。
// repeatInfo(items: string[]): { value: string; first: number; second: number; count: number } | undefined
// firstRepeated が選んだ値について、1回目と2回目の0始まりの位置、全体での回数を返します。
// 重複がなければ undefined です。
// 例　repeatInfo(["a","b","b","a","b"]) → {value:"b",first:1,second:2,count:3}
// firstRepeated は function で宣言し、関数内で new Set を使います。
//
// 復習　問8、問11、問16、09章Q01問11

export function firstRepeated() {}
