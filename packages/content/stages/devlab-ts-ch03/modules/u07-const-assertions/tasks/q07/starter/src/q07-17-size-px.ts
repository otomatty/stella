// 問17 要素の幅とすき間を合わせた全体の幅を求める
// 定数を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 定数 SIZE_PX
//   値: { S: 12, M: 16, L: 20 }
//   型: { readonly S: 12; readonly M: 16; readonly L: 20 }
//   条件: 宣言に as const を付ける
//
// 2. sizePx
//   引数: size（"S" | "M" | "L"）
//   戻り値: number
//     SIZE_PX で size に対応する幅
//   例: sizePx("L") → 20
//
// 3. layoutSize
//   引数: items（readonly ({ size: "S" | "M" | "L" } & { count: number })[]）※ count は0以上の整数
//   引数: gap（number）※ 要素同士のすき間の幅
//   戻り値: number
//     全要素の幅とすき間を合計した値。要素が0個なら0
//   条件:
//     - サイズごとの幅は sizePx で求め、count 個分を足す
//     - 隣り合う要素の間だけに gap を1回ずつ足す
//     - 同じサイズの要素の間も数える。要素が1個ならすき間は0
//   例: layoutSize([{ size: "S", count: 2 }, { size: "L", count: 1 }], 3) → 50
//   例: layoutSize([{ size: "M", count: 0 }], 4) → 0
//   （図は Web の問題ページにあります）
//
// 復習 問4、問12、問13、03章Q01問19、03章Q06問12

// ここから下に書く
