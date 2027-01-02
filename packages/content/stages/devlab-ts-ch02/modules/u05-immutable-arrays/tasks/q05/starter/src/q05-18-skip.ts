// 問18 先頭の要素を飛ばし、指定のページを取り出す
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. skip
//   引数: numbers（readonly number[]）
//   引数: n（number）※ 先頭から飛ばす個数
//   戻り値: number[]
//     先頭の n 個を除いた新しい配列
//     n が要素数以上なら []
//   条件: 元の配列を変えない
//   補足: slice が使える
//   例: skip([1, 2, 3, 4], 2) → [3, 4]
//   例: skip([1], 5) → []
//
// 2. page
//   引数: numbers（readonly number[]）
//   引数: options（{ page?: number; size?: number }）※ page は1始まりのページ番号、size は1ページの件数
//   戻り値: { items: number[]; more: boolean }
//     items → 指定ページの要素を元の順に入れた新しい配列
//     more → 次のページに要素があれば true、なければ false
//   条件:
//     - 省略した値や undefined は page なら1、size なら3を使う
//     - page か size が正の整数でなければ Error を投げる
//     - Error のメッセージは自由
//     - skip で指定ページより前の要素を飛ばす
//     - 指定ページに要素がなければ items は []、more は false
//     - 元の配列を変えない
//   例: page([1, 2, 3, 4], {}) → { items: [1, 2, 3], more: true }
//   例: page([2], { page: 2 }) → { items: [], more: false }
//   （図は Web の問題ページにあります）
//
// 復習 問3、問4、問12、02章Q01問5、02章Q04問17

export function skip() {}
