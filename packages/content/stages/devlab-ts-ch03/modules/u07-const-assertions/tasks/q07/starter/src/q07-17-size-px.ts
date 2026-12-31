// 問17 定数 SIZE_PX を { S: 12, M: 16, L: 20 } として as const で宣言して export し、sizePx を書く
//
// 関数を2つ作り、どちらも同じファイルから `export` します。
//
// ## 1. `sizePx`
//
// サイズに対応する幅を `SIZE_PX` から返します。
//
// ```ts
// sizePx(size: "S" | "M" | "L")
// ```
//
// **条件**
//
// - 定数 `SIZE_PX` の宣言に `as const` を付け、`export` する
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// sizePx("L")
// → 20
// ```
//
// ## 2. `layoutSize`
//
// 要素を横に並べたときの、すき間を含めた幅を返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// layoutSize(
//   items: readonly ({ size: "S" | "M" | "L" } & { count: number })[],
//   gap: number,
// ): number
// ```
//
// - 各サイズの幅を `sizePx` で求め、個数分を合計します。
// - 隣り合う要素の間にだけ、すき間 `gap` を1回ずつ足します。
// - 個数 `count` は `0` 以上の整数です。
//
// **例**
//
// ```ts
// layoutSize([{ size: "S", count: 2 }, { size: "L", count: 1 }], 3)
// → 50
// ```
//
// 復習 問4、問12、問13、03章Q01問19、03章Q06問12

// ここに SIZE_PX と関数 sizePx を書く
