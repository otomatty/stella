// 問14 偶数だけが並ぶ行を探す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. allEven
//   引数: numbers（readonly number[]）
//   戻り値: boolean
//     奇数が見つかった時点 → false
//     すべて偶数、または空の配列 → true
//   条件:
//     - function で宣言し、for か for-of で繰り返す
//     - map、filter、reduce、forEach は使わない
//   例: allEven([2, 4, 5]) → false
//
// 2. evenRows
//   引数: rows（readonly (readonly number[])[]）
//   戻り値: number[]
//     偶数だけが並ぶ行の番号（0始まり）を順に並べる。該当する行がなければ []
//   条件:
//     - allEven で調べる
//     - 空行は結果から除く
//   例: evenRows([[], [0, -2], [2, 3], [6]]) → [1, 3]
//
// 復習 問2、問8、問13、02章Q04問20、04章Q01問18

export function allEven() {}
