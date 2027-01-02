// 問19 同じ値を並べた配列を作り、配列の長さをそろえる
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. filled
//   引数: length（number）※ 並べる個数
//   引数: value（number）※ 並べる値
//   戻り値: number[]
//     value を length 個並べた新しい配列。length が0なら []
//   例: filled(3, 0) → [0, 0, 0]
//   例: filled(0, 7) → []
//
// 2. fixedWidth
//   引数: numbers（readonly number[]）
//   引数: size（number）※ そろえる長さ。0以上の整数
//   引数: options（{ pad?: number }）※ pad は足りない分を埋める値
//   戻り値: number[]
//     先頭から size 個までを残し、足りない分を末尾に補った新しい配列
//     size が0なら []
//   条件:
//     - 足りない分は filled で用意する
//     - pad を省略したときや undefined のときは -1 を使う。0はそのまま使う
//     - 元の配列を変えない
//     - 元と長さが同じでも新しい配列を返す
//   例: fixedWidth([2], 3, {}) → [2, -1, -1]
//   例: fixedWidth([], 2, { pad: 0 }) → [0, 0]
//   （図は Web の問題ページにあります）
//
// 復習 問1、問17、問18、02章Q02問6、02章Q04問5

export function filled() {}
