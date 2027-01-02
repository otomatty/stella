// 問19 x と y を入れ替え、道順を逆にたどる
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. swapXY
//   引数: point（[number, number]）※ 座標 [x, y]
//   戻り値: [number, number]
//     y、x の順に並べたタプル
//   補足: タプルの要素は配列の分割代入で取り出せる
//   例: swapXY([1, 2]) → [2, 1]
//
// 2. mirrorRoute
//   引数: points（readonly [number, number][]）※ 座標 [x, y] の配列
//   戻り値: [number, number][]
//     終点から逆順に座標を並べた新しい配列。残る点がなければ []
//   条件:
//     - 原点 [0, 0] を除く
//     - 残った各点の x と y は swapXY で入れ替える
//     - 元の配列や座標を変えない
//   例: mirrorRoute([[1, 2], [0, 0], [-3, 0]]) → [[0, -3], [2, 1]]
//   例: mirrorRoute([[0, 0]]) → []
//   （図は Web の問題ページにあります）
//
// 復習 問2、問16、問18、02章Q04問5、02章Q05問11

export function swapXY() {}
