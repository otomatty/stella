// 問13 最初に出てくる負の数を返す。見つかったらループを抜ける。なければ undefined
//     例: firstNegative([3, -1, -5]) → -1
// 引数と戻り値に型注釈を付けます。
// for 文か for-of 文で回します。map や filter などでループを置き換えないでください。
//
// 追加する関数も同じファイルから export します。
// negativeRows(rows: readonly (readonly number[])[]): { row: number; value: number }[]
// 各行の最初の負の数を firstNegative で探し、見つかった行だけ、1から始まる行番号と値を入力順に返します。
// 空の行も1行です。入力は変更しません。
// 例　negativeRows([[2,0],[],[5,-1,-4],[-3]]) → [{row:3,value:-1},{row:4,value:-3}]
// firstNegative は function で宣言し、for 文か for-of 文を使います。map、filter、reduce、forEach は使いません。
//
// 復習　問3、問4、問7、04章Q01問7

export function firstNegative() {}
