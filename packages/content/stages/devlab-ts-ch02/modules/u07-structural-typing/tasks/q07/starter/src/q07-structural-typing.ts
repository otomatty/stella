// 問題
// 下の Rect、Photo、Banner は、名前も用途も違う型ですが、どれも width と height を持っています。
//
// 1. 大きさを表す型 Size を、{ width: 数値; height: 数値 } として定義して export してください
//
// 2. 次の3つの関数を書いてください。どれも引数の型には Size を使い、
//    Rect、Photo、Banner のどれでも渡せるようにする
//    - area(size)         面積（width × height）を返す
//    - totalArea(sizes)   面積の合計を返す。引数は readonly Size[]
//    - isLandscape(size)  横長（width が height より大きい）なら true を返す
//
// 説明すること（答えは、この下に // のコメントで書く）
// - Photo は Size を使って定義していないのに、なぜ area に渡せるのか
// - area({ url: "a.png", width: 10, height: 20 }) のように、オブジェクトを直接書いて渡すとエラーになる。
// それはなぜか
//
// 追加する関数も同じファイルから export します。
// landscapeReport(sizes: readonly Size[], options: { max?: number }): { area: number; indices: number[] }
// isLandscape で横長だけを選び、面積の大きい順（同面積なら元の順）で最大 max 件の元の添字（0始まり）と、
// その分だけの合計面積を返します。max は0以上の整数で省略なら全件。
// area と totalArea を使い、元の配列は変えません。
// 例　landscapeReport([{width:4,height:2},{width:3,height:3},{width:8,height:1},{width:6,height:2}],
//   {max:2}) → {area:20,indices:[3,0]}
//
// 復習　問12、問19、問20、02章Q02問6、02章Q05問9、02章Q06問20

export type Rect = { width: number; height: number };
export type Photo = { url: string; width: number; height: number };
export type Banner = { text: string; color: string; width: number; height: number };

export type Size = unknown;

export function area() {}

export function totalArea() {}

export function isLandscape() {}
