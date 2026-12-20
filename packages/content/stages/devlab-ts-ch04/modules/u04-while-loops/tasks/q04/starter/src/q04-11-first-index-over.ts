// 問11 limit より大きい最初の要素の番号を返す（見つかったら break）。なければ -1
//     例: firstIndexOver([1, 5, 10], 4) → 1
// 引数と戻り値に型注釈を付けます。
// 繰り返しには while 文を使います。
//
// 追加する関数も同じファイルから export します。
// exceeded(items: readonly number[], limit: number): number
// 先頭からの累計を while で作り、firstIndexOver を使って初めて上限を超えた番号を0始まりで返します。
// 超えなければ -1。負の数もあります。
// 例 exceeded([1,2,1,-5],3) → 2
// firstIndexOver は function で宣言してください。
//
// 復習 問4、問5、問10、04章Q01問11、04章Q03問15

export function firstIndexOver() {}
